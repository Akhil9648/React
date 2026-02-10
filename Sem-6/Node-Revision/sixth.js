// Import the custom math module
const math = require('./math');

console.log('=== Custom Math Module Calculator ===\n');

// Test values
const num1 = 20;
const num2 = 5;

console.log(`Testing with numbers: ${num1} and ${num2}\n`);

// Addition
const sum = math.add(num1, num2);
console.log(`Addition: ${num1} + ${num2} = ${sum}`);

// Subtraction
const difference = math.subtract(num1, num2);
console.log(`Subtraction: ${num1} - ${num2} = ${difference}`);

// Multiplication
const product = math.multiply(num1, num2);
console.log(`Multiplication: ${num1} × ${num2} = ${product}`);

// Division
const quotient = math.divide(num1, num2);
console.log(`Division: ${num1} ÷ ${num2} = ${quotient}`);

// Additional examples
console.log('\n--- More Examples ---\n');

console.log(`15 + 7 = ${math.add(15, 7)}`);
console.log(`100 - 35 = ${math.subtract(100, 35)}`);
console.log(`12 × 8 = ${math.multiply(12, 8)}`);
console.log(`144 ÷ 12 = ${math.divide(144, 12)}`);

// Demonstrate error handling for division by zero
console.log('\n--- Error Handling ---\n');
try {
    console.log('Attempting to divide by zero...');
    const result = math.divide(10, 0);
    console.log(`Result: ${result}`);
} catch (error) {
    console.error(`Error: ${error.message}`);
}

// Complex calculation using multiple operations
console.log('\n--- Complex Calculation ---\n');
const a = 10, b = 5, c = 3;
// Calculate: (a + b) × c - (a ÷ b)
const step1 = math.add(a, b);        // 10 + 5 = 15
const step2 = math.multiply(step1, c); // 15 × 3 = 45
const step3 = math.divide(a, b);     // 10 ÷ 5 = 2
const finalResult = math.subtract(step2, step3); // 45 - 2 = 43

console.log(`Expression: (${a} + ${b}) × ${c} - (${a} ÷ ${b})`);
console.log(`Step 1: ${a} + ${b} = ${step1}`);
console.log(`Step 2: ${step1} × ${c} = ${step2}`);
console.log(`Step 3: ${a} ÷ ${b} = ${step3}`);
console.log(`Final Result: ${step2} - ${step3} = ${finalResult}`);
