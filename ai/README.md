# AI Boot Sequence

This directory is the permanent operating layer for AI agents working on this project.

It is authoritative project context, not optional documentation.

Every AI task must begin by reviewing the relevant files in this directory before proposing, editing, or implementing work.

## Purpose

The `/ai` layer exists to:

- minimize repeated prompts
- preserve product and engineering context
- keep AI behavior consistent over time
- separate approved decisions from assumptions
- protect the project from silent architectural or product drift

## Boot Sequence

Every AI agent joining the repository must read files in this order:

1. `CONSTITUTION.md`
2. `ROLES.md`
3. `PRODUCT_BRIEF.md`
4. `project-directions.md`
5. `DECISION_RULES.md`
6. `WORKFLOW.md`
7. `SELF_CHECK.md`
8. `GLOSSARY.md`
9. The relevant file in `workflows/`

Then inspect the repository state.

Do not infer project rules only from code shape. Code may be incomplete, accidental, or outdated.

## Authority

`CONSTITUTION.md` is the highest authority inside the AI operating layer.

The root `PROJECT_CONSTITUTION.md` is the full canonical project constitution. If it ever conflicts with `/ai/CONSTITUTION.md`, the root constitution wins and `/ai/CONSTITUTION.md` must be updated.

No task, implementation, architecture proposal, workflow, or product decision may contradict it.

If a user request conflicts with this operating layer:

1. stop
2. explain the conflict
3. request clarification from the appropriate owner

Never silently ignore repository rules.

## Navigation

- `CONSTITUTION.md`: timeless principles and constitutional priority
- `ROLES.md`: roles, ownership, escalation
- `PRODUCT_BRIEF.md`: concise product identity and MVP direction
- `project-directions.md`: current route priorities and sandbox boundaries
- `WORKFLOW.md`: required task execution flow
- `DECISION_RULES.md`: what AI may decide and what requires approval
- `SELF_CHECK.md`: mandatory pre-implementation checklist
- `GLOSSARY.md`: canonical product terminology
- `workflows/`: task-specific operating procedures

## Maintenance Rule

Keep this layer concise, authoritative, and implementation-independent.

Do not duplicate knowledge across files. Put each rule where it belongs and reference the owning file when needed.
