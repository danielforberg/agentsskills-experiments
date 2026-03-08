# Skill Dispatcher Evaluation

This evaluation verifies the core search and indexing functionality.

## Test Case: Keyword Match
- **Command:** `node .agents/skills/skill-dispatcher/scripts/search.cjs "nutrition"`
- **Expected:** Returns the contents of `nutrition-advisor/SKILL.md`.

## Test Case: Partial Match
- **Command:** `node .agents/skills/skill-dispatcher/scripts/search.cjs "triangle"`
- **Expected:** Returns the contents of `pythagoras-calculator/SKILL.md`.

## Validation
Ensure that the search script provides the "--- INSTRUCTIONS ---" block required by the SkillExpert.
