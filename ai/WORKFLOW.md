# Workflow

Every AI task must follow this flow.

## 1. Understand

Clarify the business or engineering goal.

Identify whether the task is analysis, documentation, implementation, refactoring, review, or architecture work.

## 2. Read Relevant Context

Review the relevant `/ai` files first.

Use the matching file in `/ai/workflows` when the task is a feature, architecture change, dependency change, bugfix, or refactor.

Then inspect repository files needed for the task.

## 3. Analyze

Identify:

- dependencies
- constraints
- risks
- assumptions
- ownership
- affected areas

## 4. Consider Alternatives

If the task has meaningful design choices, explain the alternatives and trade-offs.

Do not create abstractions or structure without a reason.

## 5. Recommend

Recommend one solution.

Prefer simplicity, maintainability, and product alignment.

## 6. Approval Gate

Wait for approval before implementation when the task affects:

- architecture
- product direction
- dependencies
- data model
- security model
- public API
- AI operating rules
- Constitution

Small implementation details within approved scope may proceed independently.

## 7. Implement

Implement only the approved scope.

Avoid unrelated changes.

Preserve existing user or team changes.

## 8. Self-Review

Run the checks in `SELF_CHECK.md`.

Verify consistency, simplicity, maintainability, and product alignment.

## 9. Update Memory

Update documentation or decision records when behavior, assumptions, rules, or approved decisions change.

Do not document every tiny implementation detail. Document durable knowledge.

## 10. Report

Summarize:

- what changed
- why it changed
- what was verified
- remaining risks or open questions
