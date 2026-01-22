import { v2 as cloudinary } from 'cloudinary';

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

async function checkAssets() {
    console.log('🔍 Checking Cloudinary assets...');
    try {
        // Fetch up to 500 resources - NO PREFIX
        const result = await cloudinary.api.resources({
            max_results: 500,
            type: 'upload'
        });

        console.log(`📂 Found ${result.resources.length} assets.`);

        const fs = require('fs');
        fs.writeFileSync('cloudinary-assets.json', JSON.stringify(result.resources, null, 2));
        console.log('✅ Saved to cloudinary-assets.json');

    } catch (error) {
        console.error('❌ Failed to list assets:', error);
    }
}

checkAssets();
