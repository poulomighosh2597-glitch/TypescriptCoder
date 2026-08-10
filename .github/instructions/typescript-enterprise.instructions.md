---
applyTo: "**/*.{ts,tsx,js,mjs,cjs}"
---

# TypeScript Enterprise Standards

Apply these standards to TypeScript work in this project:

- Prefer explicit, strict typing and safe runtime behavior.
- Avoid `any` unless there is a clear and defensible reason.
- Prefer small, composable functions and clear module boundaries.
- Use early returns and guard clauses to simplify logic.
- Keep async flows readable with `async` and `await` instead of nested chains.
- Validate inputs and handle failure states explicitly.
- Keep dependencies minimal and relevant.
- Avoid hidden side effects and unclear state mutation.
- All new TypeScript implementation files must be created inside the `src` directory.
- Write code that is readable to a senior TypeScript engineer without needing unnecessary abstraction.
- If the user restricts libraries or helper functions, rely on custom well-structured logic.
- When asked to plan, generate a design first and wait for approval before coding.
- When asked to review, provide actionable, readable suggestions prioritized by importance.
