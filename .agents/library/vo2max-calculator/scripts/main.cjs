/**
 * VO2 Max Calculator (Cooper Test)
 * Formula: (Distance - 504.9) / 44.73
 */

const args = process.argv.slice(2);

if (args.length < 1) {
  console.log("Usage: node main.cjs <distance_meters>");
  process.exit(1);
}

const distance = parseFloat(args[0]);

if (isNaN(distance) || distance < 0) {
  console.log("Error: Please provide a valid positive distance in meters.");
  process.exit(1);
}

const vo2Max = (distance - 504.9) / 44.73;

console.log(`Your estimated VO2 Max for a ${distance}m Cooper Test is ${vo2Max.toFixed(2)} mL/kg/min.`);
