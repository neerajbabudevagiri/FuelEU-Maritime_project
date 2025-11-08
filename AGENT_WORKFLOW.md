# 🤖 AI Agent Workflow Log — FuelEU Maritime Compliance Platform

This document tracks the use of AI agents during the development of the **FuelEU Maritime** full-stack assignment.  
It explains which tools were used, what they produced, how the results were validated, and the lessons learned.

---

## 🧩 Agents Used

| Agent | Purpose |
|--------|----------|
| **ChatGPT (GPT-5)** | Primary design assistant — architecture, backend API logic, Prisma schema generation, and documentation |
| **GitHub Copilot** | Inline code completions and quick React JSX boilerplate generation |
| **Cursor IDE Agent** | Refactoring imports, fixing minor syntax issues, and suggesting folder organization |
| **Claude Code** | Secondary cross-check for schema and endpoint validation |

---

## 💬 Prompts & Outputs

### 🧱 Example 1 — Backend Setup
**Prompt:**  
> “Set up a Prisma + Express backend with PostgreSQL for FuelEU Maritime routes.”

**Agent Output:**  
Generated:
- `server.ts` with `express()` app, `/routes` endpoint.
- Prisma schema with `Route` model.
- `.env` and connection string example.

**Corrections Made:**  
- Adjusted database URL for local PostgreSQL.  
- Added `npx prisma db push` migration manually.  
- Verified JSON responses using Postman.

---

### ⚖️ Example 2 — Compare Tab Logic
**Prompt:**  
> “Create an endpoint `/routes/comparison` to compute % difference and compliance based on baseline GHG intensity.”

**Agent Output:**  
Provided formula:
```ts
percentDiff = ((comparison / baseline) - 1) * 100;
and compliance rule using target = 89.3368 gCO₂e/MJ.

Corrections Made:

Added baseline.is_baseline logic in Prisma query.

Rounded percentDiff to two decimals.

Returned consistent JSON structure.

Prompt:

“Implement FuelEU Article 20 – Banking logic with /banking/bank and /banking/apply endpoints.”

Agent Output:
Generated working Express routes with Prisma models for ShipCompliance and BankEntry.

Corrections Made:

Added validation so only positive CBs can be banked.

Prevented over-application of surplus using a sum check.

Prompt:

“Create pooling API ensuring ∑CB ≥ 0 and deficit ships cannot exit worse.”

Agent Output:
Proposed a greedy redistribution algorithm sorting members by CB.
Implemented correctly after verifying edge cases.

Corrections Made:

Added DB model Pool and PoolMember.

Ensured surplus never turns negative after redistribution.

| Stage               | Validation Method                 | Adjustments                         |
| ------------------- | --------------------------------- | ----------------------------------- |
| **Database Schema** | Ran `npx prisma db push`          | Fixed composite unique keys         |
| **API Testing**     | Used Postman + curl               | Adjusted response formats           |
| **Frontend**        | Ran `npm run dev`                 | Tweaked Tailwind classes & API URLs |
| **Logic Checks**    | Manual recomputation of CB values | Corrected MJ energy formula         |

⚙️ Observations

Where AI saved time:

Prisma + Express scaffolding within minutes.

Rapid React + Tailwind boilerplate generation.

Easier refactoring using Cursor’s quick-fix suggestions.

Where AI failed or hallucinated:

Incorrect Postgres connection strings on first try.

Missed edge cases in pooling redistribution.

Some Tailwind class typos auto-completed by Copilot.

Effective combinations:

ChatGPT for logic + Copilot for small inline code.

Cursor for syntax & import fixes.

🧠 Best Practices Followed

Incremental prompting: each AI response verified before acceptance.

Versioned prompts saved in tasks.md (Cursor).

Manual validation of every endpoint before commit.

Used TypeScript strict mode to prevent silent errors.

Clear commit history showing progressive AI-assisted development.

AI agents drastically accelerated setup, logic design, and documentation.
Human verification ensured accuracy and compliance with the FuelEU Maritime specification.
The combination of ChatGPT (for reasoning) and Copilot (for speed) proved ideal for a professional-grade, AI-augmented development workflow.
# 🤖 AI Agent Workflow Log — FuelEU Maritime Compliance Platform

This document tracks the use of AI agents during the development of the **FuelEU Maritime** full-stack assignment.  
It explains which tools were used, what they produced, how the results were validated, and the lessons learned.

---

## 🧩 Agents Used

| Agent | Purpose |
|--------|----------|
| **ChatGPT (GPT-5)** | Primary design assistant — architecture, backend API logic, Prisma schema generation, and documentation |
| **GitHub Copilot** | Inline code completions and quick React JSX boilerplate generation |
| **Cursor IDE Agent** | Refactoring imports, fixing minor syntax issues, and suggesting folder organization |
| **Claude Code** | Secondary cross-check for schema and endpoint validation |

---

## 💬 Prompts & Outputs

### 🧱 Example 1 — Backend Setup
**Prompt:**  
> “Set up a Prisma + Express backend with PostgreSQL for FuelEU Maritime routes.”

**Agent Output:**  
Generated:
- `server.ts` with `express()` app, `/routes` endpoint.
- Prisma schema with `Route` model.
- `.env` and connection string example.

**Corrections Made:**  
- Adjusted database URL for local PostgreSQL.  
- Added `npx prisma db push` migration manually.  
- Verified JSON responses using Postman.

---

### ⚖️ Example 2 — Compare Tab Logic
**Prompt:**  
> “Create an endpoint `/routes/comparison` to compute % difference and compliance based on baseline GHG intensity.”

**Agent Output:**  
Provided formula:
```ts
percentDiff = ((comparison / baseline) - 1) * 100;
and compliance rule using target = 89.3368 gCO₂e/MJ.

Corrections Made:

Added baseline.is_baseline logic in Prisma query.

Rounded percentDiff to two decimals.

Returned consistent JSON structure.

Prompt:

“Implement FuelEU Article 20 – Banking logic with /banking/bank and /banking/apply endpoints.”

Agent Output:
Generated working Express routes with Prisma models for ShipCompliance and BankEntry.

Corrections Made:

Added validation so only positive CBs can be banked.

Prevented over-application of surplus using a sum check.

Prompt:

“Create pooling API ensuring ∑CB ≥ 0 and deficit ships cannot exit worse.”

Agent Output:
Proposed a greedy redistribution algorithm sorting members by CB.
Implemented correctly after verifying edge cases.

Corrections Made:

Added DB model Pool and PoolMember.

Ensured surplus never turns negative after redistribution.

| Stage               | Validation Method                 | Adjustments                         |
| ------------------- | --------------------------------- | ----------------------------------- |
| **Database Schema** | Ran `npx prisma db push`          | Fixed composite unique keys         |
| **API Testing**     | Used Postman + curl               | Adjusted response formats           |
| **Frontend**        | Ran `npm run dev`                 | Tweaked Tailwind classes & API URLs |
| **Logic Checks**    | Manual recomputation of CB values | Corrected MJ energy formula         |

⚙️ Observations

Where AI saved time:

Prisma + Express scaffolding within minutes.

Rapid React + Tailwind boilerplate generation.

Easier refactoring using Cursor’s quick-fix suggestions.

Where AI failed or hallucinated:

Incorrect Postgres connection strings on first try.

Missed edge cases in pooling redistribution.

Some Tailwind class typos auto-completed by Copilot.

Effective combinations:

ChatGPT for logic + Copilot for small inline code.

Cursor for syntax & import fixes.

🧠 Best Practices Followed

Incremental prompting: each AI response verified before acceptance.

Versioned prompts saved in tasks.md (Cursor).

Manual validation of every endpoint before commit.

Used TypeScript strict mode to prevent silent errors.

Clear commit history showing progressive AI-assisted development.

AI agents drastically accelerated setup, logic design, and documentation.
Human verification ensured accuracy and compliance with the FuelEU Maritime specification.
The combination of ChatGPT (for reasoning) and Copilot (for speed) proved ideal for a professional-grade, AI-augmented development workflow.