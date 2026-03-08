#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const SKILLS_DIR = path.join(process.cwd(), '.agents', 'library');
const OUTPUT_FILE = path.join(process.cwd(), 'skill_index.json');

function parseSkillMetadata(skillPath) {
  const skillMdPath = path.join(skillPath, 'SKILL.md');
  if (!fs.existsSync(skillMdPath)) return null;

  const content = fs.readFileSync(skillMdPath, 'utf8');
  const frontmatterMatch = content.match(/^---\s*\n([\s\S]*?)\n---/);
  
  if (!frontmatterMatch) return null;

  const frontmatter = frontmatterMatch[1];
  const metadata = {};
  
  frontmatter.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split(':');
    if (key && valueParts.length > 0) {
      metadata[key.trim()] = valueParts.join(':').trim().replace(/^["']|["']$/g, '');
    }
  });

  return {
    name: metadata.name,
    description: metadata.description,
    path: path.relative(process.cwd(), skillPath)
  };
}

function generateIndex() {
  if (!fs.existsSync(SKILLS_DIR)) {
    console.error(`Error: Skills directory not found at ${SKILLS_DIR}`);
    process.exit(1);
  }

  const skillDirs = fs.readdirSync(SKILLS_DIR).filter(file => {
    return fs.statSync(path.join(SKILLS_DIR, file)).isDirectory();
  });

  const skills = skillDirs
    .map(dir => parseSkillMetadata(path.join(SKILLS_DIR, dir)))
    .filter(skill => skill !== null);

  fs.writeFileSync(OUTPUT_FILE, JSON.stringify({ skills }, null, 2));
  console.log(`✅ Successfully generated skill index with ${skills.length} skills at ${OUTPUT_FILE}`);
}

generateIndex();
