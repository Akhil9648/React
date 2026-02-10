// 1. Create a Node.js Server that listens on port 3000 and 
// responds with "Hello, Node.js" For any incoming HTTP Rewuest.
// 2. Create a Node.js program that reads content from a file named
// input.txt and writes it to another file named output.txt
// 3. Compare the execution of synchronous and asyncronous file read 
// operations in Node.js . measure the time taken for each operation.
// 4. Create a Node.js Program that takes two numbers as command
// line arguments and prints their sum.
// 5.Install the lodash package using npm and use it to find the square root of a number
// 6.Create a custom module named math.js that exports functions for addition,substraction,multiplication and division.Then import and use the module in another file.
// Implementation of Task 1
const http = require('http');

const server = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end('Hello, Node.js');
});
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});