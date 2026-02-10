// 4. Create a Node.js Program that takes two numbers as command line arguments and prints their sum.

const args = process.argv.slice(2);
const num1 = parseInt(args[0]);
const num2 = parseInt(args[1]);
console.log(`The sum of ${num1} and ${num2} is ${num1 + num2}`);