// Problem 5: Install the lodash package using npm and use it to find the square
// root of a number.

const _ = require("lodash");

console.log("=== Square Root Calculator using Lodash ===\n");

// Test numbers
const numbers = [16, 25, 100, 144, 2, 50, 0.25];

console.log("Calculating square roots using lodash:\n");

numbers.forEach((num) => {
  // Using lodash's math functions
  // Note: Lodash doesn't have a direct sqrt function, but we can use it with Math
  // This demonstrates using lodash for number manipulation
  const squareRoot = Math.sqrt(num);

  // Using lodash to round the result to 4 decimal places
  const roundedResult = _.round(squareRoot, 4);

  console.log(`√${num} = ${roundedResult}`);
});

console.log("\n--- Additional Lodash Math Operations ---\n");

// Demonstrate other lodash math utilities
const testNumber = 16;
const sqrtValue = Math.sqrt(testNumber);

console.log(`Number: ${testNumber}`);
console.log(`Square Root: ${sqrtValue}`);
console.log(`Rounded (2 decimals): ${_.round(sqrtValue, 2)}`);
console.log(`Ceiling: ${_.ceil(sqrtValue)}`);
console.log(`Floor: ${_.floor(sqrtValue)}`);

// Using lodash with array of numbers
console.log("\n--- Working with Arrays ---\n");
const numberArray = [4, 9, 16, 25, 36];
const squareRoots = _.map(numberArray, (num) => Math.sqrt(num));

console.log(`Original numbers: [${numberArray.join(", ")}]`);
console.log(`Square roots: [${squareRoots.join(", ")}]`);
console.log(`Sum of square roots: ${_.sum(squareRoots)}`);
console.log(`Mean of square roots: ${_.mean(squareRoots)}`);