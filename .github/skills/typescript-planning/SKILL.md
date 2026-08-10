---
name: typescript-planning
description: "Use when: planning a TypeScript implementation, outlining architecture, checking dependency needs, and preparing a clear step-by-step coding plan before generation."
---

# TypeScript Planning Skill

Use this skill before implementing a TypeScript solution. The goal is to produce a practical plan, not code.

## Required behavior

1. Restate the user request clearly and identify any constraints.
2. Identify assumptions, uncertainties, or required clarifying questions.
3. Describe the recommended architecture and data flow.
4. Break the work into implementation steps.
5. Explain the TypeScript design decisions and typing approach.
6. List installation, setup, and configuration needs.
7. Mention any restrictions on packages, libraries, or helper functions.
8. Explain how the custom logic will be optimized.
9. End with a clear approval request.

## Planning format

Use this structure:

- Goal
- Requirements and constraints
- Architecture overview
- Step-by-step implementation plan
- Modules, functions, and responsibilities
- TypeScript typing strategy
- Dependencies and installation steps
- Custom logic notes and optimization strategy
- Edge cases and validation approach
- Risks and trade-offs
- Approval request

## Important standards

- Prefer explicit design over jumping straight to code.
- If the user mentioned package restrictions, do not assume dependencies are allowed.
- If a library is not necessary, explain how to implement the logic manually and efficiently.
- All newly generated source code files must be created under the `src` folder.
- Include environment setup and required commands when appropriate.
- Describe any tests, linting, or runtime validation that should be added.
- Ensure the plan is descriptive enough for a senior engineer to execute without guesswork.

## Approval wording

End with a statement like:

"I recommend the plan above. If you approve it, I will implement the TypeScript solution accordingly."

Do not generate code until the user confirms the plan.
