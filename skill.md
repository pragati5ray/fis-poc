---
name: userstory
description: Write, refine, and implement user stories for the LedgerView checker utility. Use when asked to create or work on a user story or issue.
---

# User story skill

## When to use
Use this when creating a user story issue, or when implementing one that carries the `coding` label.

## Story format
Title: short, action-focused.

Body, in this order:
1. **User story**: "As a <role>, I want <goal>, so that <benefit>."
2. **Acceptance criteria**: a checklist (`- [ ]`). Each item must be testable.
3. **Data / columns**: tables or fields involved, with a sample record.
4. **Notes**: constraints, assumptions, out of scope.

## Project rules
- The app is frontend only: `index.html`, `app.js`, `styles.css`. No backend.
- The `checker` role is read-only. Never add approve, disable, or edit actions.
- Passwords are never stored in plain text. Store a SHA-256 hash.
- Table columns: Entity ID, Entity Name, GL Account, Account Description, Currency, Period, Opening Balance, Debit Movement, Credit Movement, Closing Balance.
- Clients are Client A and Client B, chosen from a dropdown after login.

## Pipeline stages
Work is driven by labels on the issue or PR:
`coding` → `unit-testing` → `qa-testing` → `qa-test-review` → `exploratory-testing` → `qa-lead-review` → `approved`.
`changes-requested` sends work back to the rework step, then `unit-testing`.

## When implementing
1. Read the full issue, including comments.
2. Make the smallest change that meets every acceptance criterion.
3. Add or update tests for new behavior.
4. Open a pull request that references the issue (`Closes #<number>`).
5. Post a short summary and add the next label (`code-review`).
6. Never merge. A human decides at each gate.
