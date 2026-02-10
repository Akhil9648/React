// 3. Compare the execution of synchronous and asyncronous file read operations in Node.js . measure the time taken for each operation.

const fs = require('fs');
const syncStartTime = Date.now();
const syncData = fs.readFileSync('input.txt', 'utf8');
const syncEndTime = Date.now();
console.log(`Synchronous time: ${syncEndTime - syncStartTime}ms`);
const asyncStartTime = Date.now();
const asyncData = fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    const asyncEndTime = Date.now();
    console.log(`Asynchronous time: ${asyncEndTime - asyncStartTime}ms`);
}); 
