const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const skillsEvalDir = path.join(__dirname, 'skills');

console.log('--- Running Skill Evaluations ---');

fs.readdirSync(skillsEvalDir).forEach(file => {
  if (file.endsWith('.md')) {
    const filePath = path.join(skillsEvalDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Look for code blocks containing "node .agents/library/..."
    const commandRegex = /```bash\n(node .agents\/library\/.*?)```/gs;
    let match;
    
    console.log(`\n> Evaluating: ${file}`);
    
    let found = false;
    while ((match = commandRegex.exec(content)) !== null) {
      const command = match[1].trim();
      console.log(`  Running: ${command}`);
      try {
        const output = execSync(command).toString();
        console.log(`  Output: ${output.trim()}`);
        found = true;
      } catch (error) {
        console.error(`  Error running command: ${error.message}`);
      }
    }
    
    if (!found) {
      // Check for generic "node .agents/skills/..." commands (like for dispatcher)
      const genericRegex = /```bash\n(node .agents\/skills\/.*?)```/gs;
      while ((match = genericRegex.exec(content)) !== null) {
        const command = match[1].trim();
        console.log(`  Running: ${command}`);
        try {
          const output = execSync(command).toString();
          console.log(`  Output: ${output.trim()}`);
          found = true;
        } catch (error) {
          console.error(`  Error running command: ${error.message}`);
        }
      }
    }
    
    if (!found) {
      // Check for the "Command:" format used in some files
      const simpleRegex = /- \*\*Command:\*\* `(.*?)`/g;
      while ((match = simpleRegex.exec(content)) !== null) {
        const command = match[1].trim();
        console.log(`  Running: ${command}`);
        try {
          const output = execSync(command).toString();
          console.log(`  Output: ${output.trim()}`);
          found = true;
        } catch (error) {
          console.error(`  Error running command: ${error.message}`);
        }
      }
    }
  }
});

console.log('\n--- Skill Evaluations Complete ---');
