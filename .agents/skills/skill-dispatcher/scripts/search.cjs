#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const [,, ...queryParts] = process.argv;
const query = queryParts.join(' ').toLowerCase();

if (!query) {
  console.log("Usage: node search.cjs <query>");
  process.exit(1);
}

const INDEX_FILE = path.join(process.cwd(), 'skill_index.json');

if (!fs.existsSync(INDEX_FILE)) {
  console.log("Error: skill_index.json not found. Please run node generate_skill_index.cjs first.");
  process.exit(1);
}

const { skills } = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));

// Simple keyword-based ranking
const results = skills.map(skill => {
  let score = 0;
  if (skill.name.toLowerCase().includes(query)) score += 10;
  query.split(' ').forEach(word => {
    if (skill.description.toLowerCase().includes(word)) score += 1;
  });
  return { ...skill, score };
}).filter(res => res.score > 0)
  .sort((a, b) => b.score - a.score);

if (results.length === 0) {
  console.log(`No skills found matching: "${query}"`);
} else {
  const topMatch = results[0];
  const skillMdPath = path.join(process.cwd(), topMatch.path, 'SKILL.md');
  
  console.log(`\n### Skill: ${topMatch.name} (Score: ${topMatch.score})`);
  console.log(`Desc: ${topMatch.description}\n`);
  
  if (fs.existsSync(skillMdPath)) {
    console.log("--- INSTRUCTIONS ---");
    console.log(fs.readFileSync(skillMdPath, 'utf8').trim());
    console.log("--- END ---");
  } else {
    console.log("Error: SKILL.md not found at " + skillMdPath);
  }
}
