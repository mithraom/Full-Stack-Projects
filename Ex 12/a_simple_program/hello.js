/* =====================================================================
 * 12(a) Node.js - Execution of a Simple Program
 * =====================================================================
 * Demonstrates: console output, variables, functions, recursion,
 * array operations, and Node's asynchronous (event-loop) execution.
 *
 * How to run:
 *   node hello.js
 * ===================================================================== */

console.log("Hello, World! This is a simple Node.js program.\n");

// ---- Basic arithmetic ----
const num1 = 15;
const num2 = 25;
console.log(`Sum of ${num1} and ${num2} = ${num1 + num2}`);

// ---- Function + recursion ----
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}
console.log(`Factorial of 5 = ${factorial(5)}`);

// ---- Array operations ----
const numbers = [4, 8, 15, 16, 23, 42];
console.log("\nOriginal array :", numbers);
console.log("Sorted array   :", [...numbers].sort((a, b) => a - b));
console.log("Sum of array   :", numbers.reduce((acc, n) => acc + n, 0));
console.log("Even numbers   :", numbers.filter((n) => n % 2 === 0));

// ---- Demonstrating Node's non-blocking / asynchronous nature ----
console.log("\nProgram start");
setTimeout(() => {
  console.log("This line runs after 1 second (asynchronous callback)");
}, 1000);
console.log("Program end (synchronous code finished; event loop now waits)");
