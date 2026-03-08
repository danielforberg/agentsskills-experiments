#!/usr/bin/env node

const [,, city] = process.argv;

if (!city) {
  console.log("Usage: node forecast.cjs <city>");
  process.exit(1);
}

const conditions = ["Sunny", "Cloudy", "Rainy", "Partly Cloudy", "Stormy"];
const condition = conditions[Math.floor(Math.random() * conditions.length)];
const temp = Math.floor(Math.random() * (35 - 5) + 5);

console.log(`\n### Current Weather for ${city.toUpperCase()}:`);
console.log(`Condition: ${condition}`);
console.log(`Temperature: ${temp}°C`);
console.log(`Humidity: ${Math.floor(Math.random() * 100)}%`);
console.log("\n*Data provided for testing purposes.*");
