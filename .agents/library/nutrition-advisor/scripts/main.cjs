#!/usr/bin/env node

const [,, intensity, duration] = process.argv;

if (!intensity || !duration) {
  console.log("Usage: node advise.cjs <intensity: low|medium|high> <duration: minutes>");
  process.exit(1);
}

const dur = parseInt(duration);
const lowerIntensity = intensity.toLowerCase();

if (isNaN(dur)) {
  console.log("Error: Duration must be a number (minutes).");
  process.exit(1);
}

let advice = "";

if (lowerIntensity === "low") {
  advice = "Light snack before (e.g., an apple) and plenty of water. Focus on balanced meals throughout the day.";
} else if (lowerIntensity === "medium") {
  advice = `Moderate training for ${dur} minutes. Ensure 20-30g of carbs before. Post-workout, include protein (20g) and complex carbs (e.g., brown rice, oats).`;
} else if (lowerIntensity === "high") {
  advice = `High intensity for ${dur} minutes requires significant fueling. Pre-workout: Fast-digesting carbs (e.g., banana). Post-workout: Immediate protein and simple carbs. Rehydrate with electrolytes.`;
} else {
  advice = "Intensity unknown. General advice: Stay hydrated and eat a mix of macronutrients.";
}

console.log(`\n### Nutrition Advice for ${intensity.toUpperCase()} intensity (${dur} mins):`);
console.log(advice);
console.log("\n*Remember to consult a professional for a personalized nutrition plan.*");
