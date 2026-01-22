import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';
import { glob } from 'glob';

// Configuration
const CONFIG = {
    cloud_name: 'dcmc0uaio',
    api_key: '261478498239783',
    api_secret: '_TUV8BIJyC77lFQ0oEAcUQwIWjs',
};

cloudinary.config({
    cloud_name: CONFIG.cloud_name,
    api_key: CONFIG.api_key,
    api_secret: CONFIG.api_secret,
    secure: true
});

const MAP_FILE = path.join(process.cwd(), 'src/lib/cloudinary-map.json');

async function mapImages() {
    console.log('🚀 Fetching images from Cloudinary...');

    const urlMap: Record<string, string> = {};
    let nextCursor = null;
    const cloudImages: any[] = [];

    // 1. Fetch all images from Cloudinary
    do {
        const result = await cloudinary.api.resources({
            type: 'upload',
            prefix: '', // List all at root
            max_results: 500,
            next_cursor: nextCursor
        });

        cloudImages.push(...result.resources);
        nextCursor = result.next_cursor;
    } while (nextCursor);

    console.log(`☁️ Found ${cloudImages.length} images in Cloudinary.`);

    // 2. Find local files
    console.log('📂 Scanning local public directory...');
    const pattern = 'public/**/*.{png,jpg,jpeg,svg,webp}';
    const localFiles = await glob(pattern, { cwd: process.cwd() });

    console.log(`📂 Found ${localFiles.length} local images.`);

    // 3. Match
    let matchCount = 0;

    for (const file of localFiles) {
        // e.g. public/themes/vanaways/img/logo.png
        const basename = path.basename(file, path.extname(file)); // logo

        // Find in cloud images
        // heuristic: cloud public_id usually contains the filename
        // e.g. if local is "logo.png", cloud might be "logo_xyz" or just "logo"
        // Since user said they are at root, public_id might be just "vanaways-red-reverse_jzfrz3"

        const match = cloudImages.find(img => {
            const cloudName = img.public_id.split('/').pop(); // Handle if there are folders just in case, but user said root
            return cloudName.startsWith(basename);
        });

        if (match) {
            // Key: /themes/vanaways/img/logo.png (standardize to web path)
            const webPath = '/' + file.replace(/^public[\\/]/, '').replace(/\\/g, '/');
            urlMap[webPath] = match.secure_url;
            matchCount++;
        }
    }

    // 4. Save
    fs.writeFileSync(MAP_FILE, JSON.stringify(urlMap, null, 2));
    console.log(`✅ Mapped ${matchCount} images.`);
    console.log(`📝 Map saved to ${MAP_FILE}`);
}

mapImages().catch(console.error);
