import fs from 'fs';
import path from 'path';

const vansDataPath = path.join(process.cwd(), 'src/lib/data/vansData.ts');
const manufacturerPath = path.join(process.cwd(), 'src/lib/data/manufacturerContent.ts');

function updateFile(filePath: string, patterns: { regex: RegExp, replace: string }[]) {
    let content = fs.readFileSync(filePath, 'utf-8');
    let hasChanges = false;

    // specific check for import
    if (!content.includes("import { getCloudinaryUrl }")) {
        content = "import { getCloudinaryUrl } from '@/lib/cloudinary';\n" + content;
        hasChanges = true;
    }

    for (const { regex, replace } of patterns) {
        if (regex.test(content)) {
            content = content.replace(regex, replace);
            hasChanges = true;
        }
    }

    if (hasChanges) {
        fs.writeFileSync(filePath, content, 'utf-8');
        console.log(`Updated ${filePath}`);
    } else {
        console.log(`No changes needed for ${filePath}`);
    }
}

// Update vansData.ts
updateFile(vansDataPath, [
    {
        regex: /image:\s*'(\/uploads\/[^']+)'/g,
        replace: "image: getCloudinaryUrl('$1')"
    },
    {
        regex: /image:\s*'(\/themes\/[^']+)'/g,
        replace: "image: getCloudinaryUrl('$1')"
    },
    // Fix any that might use double quotes
    {
        regex: /image:\s*"(\/uploads\/[^"]+)"/g,
        replace: "image: getCloudinaryUrl(\"$1\")"
    },
    {
        regex: /image:\s*"(\/themes\/[^"]+)"/g,
        replace: "image: getCloudinaryUrl(\"$1\")"
    }
]);

// Update manufacturerContent.ts
updateFile(manufacturerPath, [
    {
        regex: /logo:\s*'(\/themes\/[^']+)'/g,
        replace: "logo: getCloudinaryUrl('$1')"
    }
]);
