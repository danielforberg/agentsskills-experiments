# Workspace Agents and Skills (Subagent Architecture)

This workspace uses a **Subagent Specialist** for maximum token efficiency. 

## The Subagent

- **SkillExpert**: A specialized agent that handles all skill library search and execution. 
  - Location: `.agents/agents/SkillExpert.md`
  - Purpose: Isolates complex instructions and execution logs from your main chat.

## The Skill Library (On-Demand)

Stored in `.agents/library/`, accessible by the `SkillExpert`:
- **nutrition-advisor**: Training-based nutrition advice.
- **pythagoras-calculator**: Triangle math calculations.
- **weather-forecast**: Simulated weather reports.
- **vo2max-calculator**: Cooper Test VO2 Max estimation.

## Workflow (Ultra-Efficient)

1.  **Inquiry:** User asks for help with a specialized task.
2.  **Delegation:** The Main Agent "hires" the `SkillExpert` subagent.
3.  **Specialist Work:** The `SkillExpert` searches the library, reads the instructions, and runs the script in its *own* separate context.
4.  **Final Answer:** The `SkillExpert` returns only the final answer to the Main Agent. Your main history stays clean and fast.
