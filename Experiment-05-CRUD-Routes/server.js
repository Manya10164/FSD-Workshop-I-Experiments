
const http = require('http');

// Sample student records
let students = [
    { id: 1, name: 'Aarav', age: 20 }
];

// Helper function to send JSON response
function sendResponse(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json'
    });
    res.end(JSON.stringify(data));
}

// Helper function to read JSON request body
function getRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                resolve(JSON.parse(body));
            } catch (error) {
                reject(error);
            }
        });

        req.on('error', reject);
    });
}

// Create HTTP server
const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    const method = req.method;

    // GET: Fetch all students
    if (method === 'GET' && path === '/students') {
        return sendResponse(res, 200, students);
    }

    // POST: Add a new student
    if (method === 'POST' && path === '/students') {
        try {
            const data = await getRequestBody(req);

            if (!data.name || !Number.isInteger(data.age) || data.age <= 0) {
                return sendResponse(res, 400, {
                    message: 'Valid name and age are required'
                });
            }

            const newStudent = {
                id: Date.now(),
                name: data.name,
                age: data.age
            };

            students.push(newStudent);

            return sendResponse(res, 201, newStudent);
        } catch (error) {
            return sendResponse(res, 400, {
                message: 'Invalid JSON data'
            });
        }
    }

    // Extract student ID from URL
    const match = path.match(/^\/students\/(\d+)$/);

    if (match && (method === 'PUT' || method === 'DELETE')) {
        const id = Number(match[1]);
        const index = students.findIndex(student => student.id === id);

        if (index === -1) {
            return sendResponse(res, 404, {
                message: 'Student not found'
            });
        }

        // PUT: Update student
        if (method === 'PUT') {
            try {
                const data = await getRequestBody(req);

                if (!data.name || !Number.isInteger(data.age) || data.age <= 0) {
                    return sendResponse(res, 400, {
                        message: 'Valid name and age are required'
                    });
                }

                students[index] = {
                    ...students[index],
                    name: data.name,
                    age: data.age
                };

                return sendResponse(res, 200, students[index]);
            } catch (error) {
                return sendResponse(res, 400, {
                    message: 'Invalid JSON data'
                });
            }
        }

        // DELETE: Remove student
        if (method === 'DELETE') {
            const deletedStudent = students.splice(index, 1)[0];

            return sendResponse(res, 200, {
                message: 'Student deleted successfully',
                student: deletedStudent
            });
        }
    }

    // Handle invalid routes
    return sendResponse(res, 404, {
        message: 'Route not found'
    });
});

// Start server
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
