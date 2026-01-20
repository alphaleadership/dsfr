const fs = require('fs');
const path = require('path');

// Function to check if a file is binary
function isBinaryFile(fileBuffer) {
    const isBinary = fileBuffer.some((byte, i) => {
        if (i < 5000) { // Check first 5000 bytes
            return byte === 0;
        }
        return false;
    });
    return isBinary;
}


const directory = '.';

const replacements = [
    { from: /dsfr-project/g, to: 'dsfr-project' },
    { from: /dsfr-project/g, to: 'dsfr-project' },
    { from: /dsfr-project/g, to: 'dsfr-project' },
    { from: /\bSIG\b/g, to: 'dsfr-project' },
    { from: /Nom de l’entité \(ministère, secrétariat d‘état, organisation\)/g, to: "Nom de l'entité" },
    { from: /organisation\.fr/g, to: 'url-to-replace.com' },
    { from: /\bgouvernement\b/gi, to: 'organisation' },
];

function replaceInFile(filePath) {
    try {
        const fileBuffer = fs.readFileSync(filePath);
        if(isBinaryFile(fileBuffer)) {
            // console.log(`Skipping binary file: ${filePath}`);
            return;
        }

        let content = fileBuffer.toString('utf8');
        let originalContent = content;

        for (const replacement of replacements) {
            content = content.replace(replacement.from, replacement.to);
        }

        if (content !== originalContent) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated: ${filePath}`);
        }
    } catch (error) {
        console.error(`Error processing file ${filePath}:`, error);
    }
}

function getAllFiles(dirPath, arrayOfFiles) {
    const files = fs.readdirSync(dirPath);

    arrayOfFiles = arrayOfFiles || [];

    files.forEach(function(file) {
        if (fs.statSync(dirPath + "/" + file).isDirectory()) {
            // Exclude specific directories
            if (!['.git', 'node_modules', 'dist', 'storybook'].includes(file)) {
                arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
            }
        } else {
            arrayOfFiles.push(path.join(dirPath, "/", file));
        }
    });

    return arrayOfFiles;
}

const allFiles = getAllFiles(directory);
allFiles.forEach(replaceInFile);

console.log('Cleanup script finished.');
