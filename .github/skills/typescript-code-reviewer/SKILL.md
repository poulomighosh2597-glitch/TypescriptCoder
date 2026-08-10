---
name: typescript-code-reviewer
description: "Use when: reviewing TypeScript code for correctness, maintainability, architecture, security, performance, and adherence to enterprise standards."
---

# TypeScript Code Reviewer Skill

Use this skill to review code in a professional, structured, and constructive way.

## Review priorities

Evaluate the code against these standards:

- Correctness and logic quality
- Type safety and TypeScript best practices
- Maintainability and readability
- Security and validation of external inputs
- Performance and inefficiency risks
- Error handling and resilience
- Dependency hygiene and unnecessary package use
- Testability and coverage gaps
- Architectural clarity and cohesion

## Review output format

Provide the review in this order:

- Overall assessment
- Key strengths
- Issues found by priority
- Suggested fixes in human-readable language
- Recommended refactoring or improvements
- Final recommendation

## Review guidance

- Be precise and objective.
- Identify root causes, not just symptoms.
- Suggest practical fixes that align with TypeScript best practices.
- Keep suggestions actionable and understandable for a developer.
- If a code issue is severe, mark it clearly as a high-priority concern.
- If the code is valid, say so and explain why.

## TypeScript standards for review

Flag common problems such as:

- unsafe `any` usage
- missing null checks or improper type narrowing
- nested callback or promise complexity
- poor error handling
- overuse of external packages
- unclear abstractions or bloated functions
- unvalidated inputs or risky assumptions
- missing tests for critical logic
- unclear naming or inconsistent conventions

Deliver the review in a professional, non-judgmental tone that helps the author improve the code without confusion.
