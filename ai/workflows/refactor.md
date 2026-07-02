# Refactor Workflow

Use this workflow for improving structure without changing intended behavior.

## Required Context

Read:

- `../CONSTITUTION.md`
- `../DECISION_RULES.md`
- `../WORKFLOW.md`
- `../SELF_CHECK.md`

## Process

1. State the maintainability problem.
2. Confirm behavior must remain unchanged.
3. Identify affected boundaries.
4. Prefer small, reversible changes.
5. Avoid new abstractions unless they remove real complexity.
6. Get approval if boundaries, architecture, public contracts, or dependencies change.
7. Implement incrementally.
8. Verify behavior did not change.
9. Update durable documentation only if structure or ownership changed.

## Done Criteria

- Behavior is preserved.
- The code is easier to reason about.
- No architecture change is disguised as refactoring.
- Verification matches the risk.
