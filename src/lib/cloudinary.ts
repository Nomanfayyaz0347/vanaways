import cloudinaryMap from './cloudinary-map.json';

// Type for the map
const urlMap: Record<string, string> = cloudinaryMap;

/**
 * Transforms a local image path to a Cloudinary URL if available.
 * @param src - The local path (e.g. "/themes/vanaways/img/logo.png")
 * @returns The Cloudinary URL or the original src if not found.
 */
export function getCloudinaryUrl(src: string): string {
    // If it's already a Cloudinary URL, return it
    if (src.includes('res.cloudinary.com')) return src;

    // If exact match exists in map, use it
    if (urlMap[src]) return urlMap[src];

    // Try decoding the URL (e.g. %20 -> space)
    const decodedSrc = decodeURIComponent(src);
    if (urlMap[decodedSrc]) return urlMap[decodedSrc];

    // Try matching without leading slash if input doesn't have it
    // or adding it if it does
    const altSrc = src.startsWith('/') ? src.slice(1) : '/' + src;
    if (urlMap[altSrc]) return urlMap[altSrc];

    // Try decoded alt src
    const decodedAltSrc = decodeURIComponent(altSrc);
    if (urlMap[decodedAltSrc]) return urlMap[decodedAltSrc];

    // Fallback: If no map entry, try the loose filename approach (for newly added but unmapped files)
    // ONLY if it's not a Cloudinary URL already
    const filename = decodeURIComponent(src.split(/[\\/]/).pop() || '');
    if (filename) {
        // Try to find a partial match in the values of the map
        // This is expensive but safer for now? Or maybe just return src.
        // Let's iterate values to find filename with suffix
        const entries = Object.entries(urlMap);
        for (const [key, url] of entries) {
            // Check if url ends with filename (ignoring query params if any) or has filename + "_"
            if (url.includes(`/${filename}`)) { // simplistic check
                // We need to be careful. Cloudinary URL: .../upload/v123/name_suffix.png
                // filename: name.png. Match: name_suffix.png

                // extract public id from url
                const parts = url.split('/');
                const lastPart = parts[parts.length - 1]; // "name_suffix.png"

                // if filename is "logo.png", we look for "logo_" start in lastPart
                const nameWithoutExt = filename.substring(0, filename.lastIndexOf('.'));
                const ext = filename.substring(filename.lastIndexOf('.'));

                if (lastPart.startsWith(nameWithoutExt + '_') && lastPart.endsWith(ext)) {
                    return url;
                }
            }
        }
    }

    // Default to src (local) if not found
    return src;
}

/**
 * Use this for Next.js Image loader if needed
 */
export function cloudinaryLoader({ src, width, quality }: { src: string, width: number, quality?: number }) {
    const cloudUrl = getCloudinaryUrl(src);

    // If it's already a Cloudinary URL, we can optimize it
    if (cloudUrl.includes('res.cloudinary.com')) {
        const params = ['f_auto', 'c_limit', `w_${width}`, `q_${quality || 'auto'}`];
        // Insert params after /upload/
        return cloudUrl.replace('/upload/', `/upload/${params.join(',')}/`);
    }

    return src;
}
