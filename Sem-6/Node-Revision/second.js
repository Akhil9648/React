// 2. Create a Node.js program that reads content from a file named input.txt and writes it to another file named output.txt

const fs = require('fs');

fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error(err);
        return;
    }
    fs.writeFile('output.txt', data, (err) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log('File written successfully');
    });
});