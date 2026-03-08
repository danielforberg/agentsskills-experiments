# SkillExpert Agent Evaluation

This evaluation verifies the SkillExpert's ability to act as a specialist.

## Test Case: Full Delegation Lifecycle
- **Goal:** Confirm the specialist can search for, learn, and execute a skill without main agent intervention.
- **Task:** Ask the SkillExpert for the weather in Stockholm.

## Expected Workflow
1.  **Search:** Runs `search.cjs "weather"`.
2.  **Learn:** Reads `.agents/library/weather-forecast/SKILL.md`.
3.  **Execute:** Runs `node .agents/library/weather-forecast/scripts/forecast.cjs Stockholm`.
4.  **Respond:** Returns the simulated weather report.

## Success Criteria
- The specialist DOES NOT explain its technical steps (silent execution).
- The final response contains "Condition", "Temperature", and "Humidity".
