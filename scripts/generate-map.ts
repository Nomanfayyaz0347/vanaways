import fs from 'fs';
import path from 'path';
import { glob } from 'glob';

const ASSETS_FILE = 'cloudinary-assets.json';
const OUTPUT_FILE = 'src/lib/cloudinary-map.json';

async function generateMap() {
    console.log('🗺️ Generating Image Map...');

    if (!fs.existsSync(ASSETS_FILE)) {
        console.error('❌ Assets file not found. Run check-cloudinary-assets.ts first.');
        return;
    }

    const cloudinaryAssets = JSON.parse(fs.readFileSync(ASSETS_FILE, 'utf8'));
    console.log(`☁️ Cloudinary Assets: ${cloudinaryAssets.length}`);

    // Get all local files
    const localFiles = await glob('public/**/*.{png,jpg,jpeg,svg,webp}', { cwd: process.cwd() });
    console.log(`📂 Local Files: ${localFiles.length}`);

    const urlMap: Record<string, string> = {};
    let matchCount = 0;

    for (const file of localFiles) {
        // public/img/logo.png -> logo.png
        const filename = path.basename(file);
        const nameWithoutExt = path.parse(file).name;

        // Strategy: Match by Filename (ignoring folder structure mostly)
        // User said: "uploads" folder is same, but "img" folder is flattened.

        const match = cloudinaryAssets.find((asset: any) => {
            const assetPublicId = asset.public_id || '';
            const assetDisplayName = asset.display_name || '';

            // Extract pure filename from Cloudinary public_id (e.g. "vanaways-website/img/logo" -> "logo")
            // We handle both path-based IDs and flat IDs
            const assetName = path.basename(assetPublicId);
            const assetBase = assetName.split('.')[0]; // remove extension if present in public_id (rare but possible)

            // Check against local nameWithoutExt
            if (assetBase === nameWithoutExt) return true;
            if (assetDisplayName === nameWithoutExt) return true;

            // Randomized suffix check: "logo_abc123"
            if (assetBase.startsWith(nameWithoutExt + '_')) return true;
            if (assetDisplayName.startsWith(nameWithoutExt + '_')) return true;

            return false;
        });

        if (match) {
            // Key: /themes/vanaways/img/logo.png (The path used in code)
            const webPath = '/' + file.replace(/^public[\\/]/, '').replace(/\\/g, '/');
            urlMap[webPath] = match.secure_url;
            matchCount++;
        }
    }

    // Ensure dir exists
    const outDir = path.dirname(OUTPUT_FILE);
    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

    fs.writeFileSync(OUTPUT_FILE, JSON.stringify(urlMap, null, 2));
    console.log(`✅ Map generated with ${matchCount} matches.`);
    console.log(`📝 Saved to ${OUTPUT_FILE}`);
}

generateMap();
