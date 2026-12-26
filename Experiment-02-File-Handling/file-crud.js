
const fs = require('fs').promises;

async function fileCRUD() {
    const fileName = 'notes.txt';

    try {
        // Create and write file
        await fs.writeFile(fileName, 'FSD Workshop-I');
        console.log('File created.');

        // Read original content
        const original = await fs.readFile(fileName, 'utf8');
        console.log('Original content:');
        console.log(original);

        // Append new content
        await fs.appendFile(
            fileName,
            '\nLearning Node.js file system module.'
        );

        // Read updated content
        const updated = await fs.readFile(fileName, 'utf8');
        console.log('\nUpdated content:');
        console.log(updated);

        // Delete file
        await fs.unlink(fileName);
        console.log('\nFile deleted.');

    } catch (error) {
        console.log('Error:', error.message);
    }
}

fileCRUD();
