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

const PUBLIC_DIR = path.join(process.cwd(), 'public');
const MAP_FILE = path.join(process.cwd(), 'cloudinary-map.json');

async function migrate() {
    console.log('🚀 Starting Cloudinary migration...');

    // Find all images
    // Note: glob patterns need forward slashes even on Windows
    const pattern = 'public/**/*.{png,jpg,jpeg,svg,webp}';
    const files = await glob(pattern, { cwd: process.cwd() });

    console.log(`📂 Found ${files.length} images to process.`);

    const urlMap = {};
    let successCount = 0;
    let failCount = 0;

    for (const file of files) {
        // file is relative to cwd, e.g., 'public/img/logo.png'
        const absolutePath = path.join(process.cwd(), file);

        // Create a folder structure in Cloudinary that mirrors public/
        // Remove 'public/' from start and extension from end for public_id
        // e.g. 'public/themes/vanaways/img/logo.png' -> 'themes/vanaways/img/logo'
        const relativePath = file.replace(/^public[\\/]/, '');
        const folder = path.dirname(relativePath).replace(/\\/g, '/');
        const filename = path.basename(relativePath, path.extname(relativePath));
        const publicId = `${folder}/${filename}`;

        try {
            console.log(`⬆️ Uploading: ${relativePath}...`);

            const result = await cloudinary.uploader.upload(absolutePath, {
                folder: `vanaways-website/${folder}`,
                use_filename: true,
                unique_filename: false,
                overwrite: false
            });

            // Store mapping: "/img/logo.png" -> "https://res.cloudinary..."
            // usage in code is usually "/themes/..." so we map "/" + relativePath
            const webPath = '/' + relativePath.replace(/\\/g, '/');
            urlMap[webPath] = result.secure_url;

            console.log(`✅ Uploaded: ${result.secure_url}`);
            successCount++;
        } catch (error: any) {
            console.error(`❌ Failed: ${relativePath}`);
            console.error(`Error Details:`, error);
            // Stop immediately to debug credentials
            process.exit(1);
        }
    }

    // Save map
    fs.writeFileSync(MAP_FILE, JSON.stringify(urlMap, null, 2));
    console.log(`\n🎉 Migration complete!`);
    console.log(`✅ Success: ${successCount}`);
    console.log(`❌ Failed: ${failCount}`);
    console.log(`📝 Map saved to ${MAP_FILE}`);
}

migrate().catch(console.error);
