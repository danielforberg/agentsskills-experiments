#!/usr/bin/env node

const [,, a, b] = process.argv;

if (!a || !b) {
  console.log("Usage: node calculate.cjs <a> <b>");
  process.exit(1);
}

const sideA = parseFloat(a);
const sideB = parseFloat(b);

if (isNaN(sideA) || isNaN(sideB)) {
  console.log("Error: Both sides must be numbers.");
  process.exit(1);
}

const hypotenuse = Math.sqrt(Math.pow(sideA, 2) + Math.pow(sideB, 2));
console.log(`The hypotenuse for sides ${sideA} and ${sideB} is ${hypotenuse.toFixed(2)}.`);
