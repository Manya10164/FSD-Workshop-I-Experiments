const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;

async function sendPage(res, filename) {
    try {
        const filePath = path.join(__dirname, 'public', filename);
        const content = await fs.readFile(filePath, 'utf8');
        res.send(content);
    } catch (error) {
        res.status(500).send('Error loading page');
    }
}

// Home page
app.get('/', (req, res) => {
    sendPage(res, 'index.html');
});

// About page
app.get('/about', (req, res) => {
    sendPage(res, 'about.html');
});

// Contact page
app.get('/contact', (req, res) => {
    sendPage(res, 'contact.html');
});

// 404 route
app.use((req, res) => {
    res.status(404).send('404 - Page Not Found');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});