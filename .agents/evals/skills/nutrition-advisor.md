# Nutrition Advisor Skill Evaluation

## Test Cases

| Input (Intensity) | Input (Duration) | Expected Keywords |
| :--- | :--- | :--- |
| low | 20 | "hydration", "light" |
| high | 60 | "banana", "electrolytes", "protein" |

## Validation Command
```bash
node .agents/library/nutrition-advisor/scripts/main.cjs high 60
```
