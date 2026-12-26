
const http = require('http');

const server = http.createServer((req, res) => {

    // Set status code
    res.statusCode = 200;

    // Set response headers
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('X-Workshop', 'FSD-Workshop-I');

    // Send response
    res.end('Hello World');
});

// Start server
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
