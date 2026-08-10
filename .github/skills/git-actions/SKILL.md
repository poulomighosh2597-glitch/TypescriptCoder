---
name: git-actions
description: "Use when: preparing repository actions for Git, checking status, adding files, committing changes, authenticating to a Git remote, and pushing code to the repository named TypescriptCoder after explicit user approval."
---

# Git Actions Skill

Use this skill when the user wants help with Git operations for the repository named `TypescriptCoder`.

## Required behavior

1. Confirm the target repository name is `TypescriptCoder`.
2. Verify local repository state before making any action.
3. Check git status and identify changed, untracked, or staged files.
4. Explain the intended actions in human-readable terms before performing them.
5. Ask the user for explicit approval before any push to the remote repository.
6. If authentication is required, guide the user to sign in securely and only proceed after credentials are available.
7. Perform the normal Git workflow in the correct order:
   - `git status`
   - `git add ...`
   - `git commit -m "..."` when appropriate
   - `git push ...`
8. If the repository remote is not configured, identify the remote setup requirement and ask for the remote URL or auth method.
9. Do not push code without clear user confirmation.

## Safe workflow

Before pushing, present a summary like:

- repository: TypescriptCoder
- branch: current branch name
- files changed
- commit message
- remote and branch to push to
- risk or validation notes

Then ask:

"Please confirm that you want me to proceed with the Git push to the TypescriptCoder repository."

Only after approval should the push be executed.

## Important standards

- Never push without explicit user approval.
- Never expose sensitive tokens or credentials in output.
- Prioritize correctness and safe repository actions.
- Keep operations transparent and explain each step clearly.
- If a repo is missing, ask for the correct path or remote before proceeding.
- Prefer standard Git commands and safe repository hygiene.

## Command flow

The agent should follow this sequence when appropriate:

1. `git status`
2. `git add <files>`
3. `git commit -m "<message>"`
4. `git push origin <branch>`

If the user has not confirmed the push, stop before step 4.
