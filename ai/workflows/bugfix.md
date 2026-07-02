# Bugfix Workflow

Use this workflow for correcting broken or incorrect behavior.

## Required Context

Read:

- `../DECISION_RULES.md`
- `../WORKFLOW.md`
- `../SELF_CHECK.md`
- `../GLOSSARY.md` when domain language is involved

## Process

1. Reproduce or understand the failure.
2. Identify expected behavior and source of truth.
3. Find the smallest maintainable fix.
4. Check whether the bug reveals a deeper product, architecture, or data issue.
5. Get approval if the fix requires scope, architecture, dependency, or contract changes.
6. Implement the fix.
7. Add or update verification appropriate to the risk.
8. Document only durable lessons or decisions.

## Done Criteria

- The root behavior is corrected.
- The fix is scoped.
- Regression risk is addressed.
- No unrelated refactor is included.
