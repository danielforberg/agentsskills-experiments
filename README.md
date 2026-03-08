# Agent Skills Experiments: Pushing Agentic Maturity 🚀

> **From Level 0 to Level 2**: A blueprint for building a token-efficient, scalable Agentic Task Force using GeminiCLI and Node.js.

This repository demonstrates a portable and powerful foundation for an **Agentic Task Force**. It moves beyond simple prompt engineering (Level 0) to a structured, multi-agent system (Level 2) where reasoning is decoupled from execution.

## 🎯 The Goal: Maximum Capability, Minimum Tokens

The core philosophy is **efficiency**. As agentic systems grow, context windows bloat. This project solves that by implementing a **Skill Dispatcher** and **Skill Expert** architecture that dynamically loads only the necessary tools for the job.

### Why this matters?
- **Token Budget**: Loading descriptions for 100+ skills into every prompt is expensive and confuses the LLM.
- **Context Caching**: By structuring skills and agents correctly, we leverage Gemini's context caching to drastically reduce costs for repeated operations.
- **Portability**: Built on standard Node.js tooling, making these skills deployable anywhere.

---

## 🏗 Architecture

### 1. The Skill Index (The Map)
Instead of feeding the full content of every skill to the agent, we generate a lightweight `skill_index.json`.
- **Tool**: `generate_skill_index.cjs`
- **Function**: Scans `.agents/library/`, extracts metadata, and builds a searchable index.
- **Benefit**: The main agent only sees a tiny list of "Capabilities", not the heavy code/instructions.

### 2. The Skill Dispatcher (The Router)
The "Brain" of the operation.
- **Role**: Analyzes the user's request against the `skill_index.json`.
- **Action**: Identifies *exactly* which skill is needed.
- **Handoff**: Delegates the specific task to the **Skill Expert**.
- **Definition**: `.agents/skills/skill-dispatcher/SKILL.md`

### 3. The Skill Expert (The Specialist)
The "Hands" of the operation.
- **Role**: A sub-agent that spins up *on-demand*.
- **Context**: Loads **only** the specific instructions and script for the chosen skill (e.g., `nutrition-advisor` or `pythagoras-calculator`).
- **Execution**: Runs the Node.js script in a sandboxed environment and returns just the final answer.
- **Result**: The main conversation history remains clean, fast, and cheap.
- **Definition**: `.agents/agents/SkillExpert.md`

---

## ⚡️ Workflow: The "Just-in-Time" Approach

1.  **Inquiry**: User asks: *"Calculate the hypotenuse of a triangle with sides 3 and 4."*
2.  **Dispatch**: The Main Agent checks the Index. *"Ah, this looks like a job for `pythagoras-calculator`."*
3.  **Delegation**: The **Skill Expert** is summoned. It reads `.agents/library/pythagoras-calculator/SKILL.md`.
4.  **Execution**: The Expert runs the math script.
5.  **Result**: The Expert returns `5` to the Main Agent.
6.  **Response**: Main Agent tells user: *"The hypotenuse is 5."*

**Token Savings**: The Main Agent never saw the math code. The Expert never saw the user's chat history about the weather.

---

## 📊 Analyzing Token Efficiency (gcli-request-*.json)

This workspace includes `gcli-request-*.json` files, which are logs of actual interactions. These are crucial for verifying the efficiency of the architecture.

**Key Stats to Watch:**
- **`usageMetadata.promptTokenCount`**: The total tokens sent to the model. In a standard setup, this grows linearly with every added skill. In this architecture, it stays flat.
- **`usageMetadata.cachedContentTokenCount`**: The number of tokens served from the cache. High numbers here mean you are successfully reusing the "Dispatcher" and "Expert" instructions without paying for them again.
- **`contents`**: Inspecting the `contents` array reveals that the heavy `SKILL.md` instructions are **absent** from the Main Agent's history, proving the isolation works.

---

## 🧪 Evaluations: Trajectory, Relevance & Fulfillment

We use a multi-dimensional evaluation strategy to ensure the "Task Force" is not just efficient, but also smart and accurate.

### 1. Trajectory (The "How")
**Goal:** Verify the agent took the optimal path without looping or hallucinating.
- **Method:** Analyze `gcli-request-*.json`.
- **Check:** Did the agent go `Dispatcher -> Search -> Expert -> Script`? Or did it try to guess the answer first?
- **Success:** A clean, linear progression of tool calls.

### 2. Relevance (The "Choice")
**Goal:** Verify the Dispatcher selected the *correct* skill for the job.
- **Method:** System Evals (`.agents/evals/system/token-efficiency.md`).
- **Check:** If the user asked for "Nutrition", did the Dispatcher load `nutrition-advisor`? Or did it accidentally load `weather-forecast`?
- **Success:** The `search.cjs` script returns the exact match for the user's intent.

### 3. Fulfillment (The "Result")
**Goal:** Verify the final output is factually correct.
- **Method:** Skill Evals (`.agents/evals/skills/*.md`) run via `run_evals.cjs`.
- **Check:** Does `calculate.cjs 3 4` output `5`? Does `forecast.cjs Stockholm` return a weather report?
- **Success:** The script output matches the "Expected" block in the markdown eval file.

### 4. Performance (The "Cost")
**Goal:** Verify the token budget stays within limits.
- **Method:** Monitor `promptTokenCount` in the logs.
- **Success:** The Main Agent's context remains under 2,000 tokens even after executing complex, multi-step tasks.

---

## 🏃‍♂️ Running the Evals

To verify **Fulfillment** and **Relevance** automatically:

```bash
node .agents/evals/run_evals.cjs
```

This script parses the markdown files in `.agents/evals/skills/` and executes the defined validation commands, ensuring your skills are working as promised.

---

## 🛠 Tech Stack & Portability

- **GeminiCLI**: The orchestration engine.
- **Node.js**: The universal runtime for skills.
- **File-System Based**: No complex databases required. Skills are just folders with a `SKILL.md` and a script.

## 🚀 Future Vision: The Task Force

This setup is the seed for a full **Agentic Task Force**. By treating skills as modular, indexable units, we can scale from 5 skills to 500 without degrading performance.

- **Level 0**: One prompt doing everything (Messy, expensive).
- **Level 1**: Hardcoded tools (Rigid).
- **Level 2 (This Repo)**: Dynamic dispatch, sub-agents, and context-aware execution.

---

*Experiment. Build. Optimize.*
