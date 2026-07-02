# Dependency Change Workflow

Use this workflow when adding, replacing, upgrading, or removing a dependency.

## Required Context

Read:

- `../CONSTITUTION.md`
- `../DECISION_RULES.md`
- `../WORKFLOW.md`
- `../SELF_CHECK.md`

## Process

1. Define the problem the dependency solves.
2. Check whether existing tools are sufficient.
3. Evaluate maintenance, security, licensing, size, and operational risk.
4. Compare realistic alternatives.
5. Recommend one path.
6. Get approval before adding or replacing dependencies.
7. Keep integration narrow and reversible where possible.
8. Document durable dependency reasoning if the choice affects architecture or long-term maintenance.

## Done Criteria

- The dependency has a clear reason.
- Alternatives were considered.
- Approval was obtained.
- The integration does not spread unnecessarily.
- Long-term risk is visible.
