# Repository Recommendations v2

## CTO Critique of v1

The first recommendation was directionally correct: document the project before implementation, preserve the broader product vision, and avoid premature framework setup.

However, it was still too expansive for Day 0. It introduced too many folders, too many future-facing documents, and several implied architecture choices before the CTO has approved the technical direction.

The goal of v2 is to reduce ceremony while improving long-term maintainability.

## Unnecessary Complexity in v1

The following parts were too early:

- `apps/`, `packages/`, `services/`, `infrastructure/`, and `scripts/` at repository root before a stack or repository strategy is approved.
- Separate documentation folders for every category before we know which docs are actually needed.
- Multiple ADR placeholders for frontend, backend, database, and deployment before those decisions are ready.
- Mentioning a modular monolith as a recommendation without first documenting the decision criteria.
- Creating a broad architecture documentation tree before the product MVP boundary is clear.

The risk: a Day 0 repository starts to look architecturally decided when it is not.

## Premature Documents

These documents should not exist yet as full documents:

- `data-storage.md`
- `api-strategy.md`
- `deployment.md`
- `observability.md`
- `security.md`
- `testing-strategy.md`
- stack-specific coding standards
- frontend/backend/database ADRs

They are important later, but premature now. At this stage, they would mostly contain guesses.

Better approach: keep placeholders as sections in a single architecture brief or decision log until real decisions are made.

## Missing Documentation

v1 missed several important Day 0 documents:

- `project-brief.md`: one concise source of truth for what this project is and is not.
- `decision-log.md`: lightweight alternative to many ADR files at the start.
- `assumptions.md`: explicit list of current assumptions that must be validated.
- `open-questions.md`: business, product, and technical questions blocking implementation.
- `scope-boundaries.md`: what is in MVP, what is later, and what is intentionally excluded.
- `ai-collaboration.md`: rules for how AI agents should propose, change, and document work.

These are more useful than detailed technical docs before implementation begins.

## Assumptions I Made

The v1 proposal implicitly assumed:

- A monorepo may be used.
- The system will likely become modular.
- Restaurants are the first market, but the domain must support more venue types later.
- Reservation is a module, not the product core.
- The team will use PR-based development.
- The CTO will approve architecture before implementation.
- Documentation will be maintained as the product evolves.

Most of these are reasonable, but they should be documented as assumptions, not treated as decisions.

## AI-First Improvements

Because this project is being shaped with AI collaboration from Day 0, the repository should include explicit AI operating rules.

Recommended AI documentation:

```text
docs/ai-collaboration.md
```

This should define:

- AI must not invent requirements.
- AI must distinguish assumptions from approved decisions.
- AI must propose before changing architecture.
- AI must update docs when decisions change.
- AI must explain dependency additions.
- AI must avoid generating large structures before approval.
- AI must preserve product language: venue experience platform, not just reservation system.

This is unusually important here because AI can create convincing but premature structure very quickly.

## Repository Improvements

v1 recommended too much root structure too soon.

Recommended Day 0 structure:

```text
/
  README.md
  docs/
    project-brief.md
    scope-boundaries.md
    assumptions.md
    open-questions.md
    decision-log.md
    ai-collaboration.md
```

Do not create application folders yet.

Create implementation folders only after the CTO approves:

- repository strategy
- application architecture
- technology stack
- deployment assumptions

This keeps the repository honest.

## Product Documentation Improvements

The product docs should focus less on document categories and more on product clarity.

Recommended product-first docs:

```text
docs/project-brief.md
docs/scope-boundaries.md
docs/assumptions.md
docs/open-questions.md
```

`project-brief.md` should answer:

- What are we building?
- Who is it for first?
- What problem does it solve?
- Why is it not just a reservation system?
- What is the product philosophy?

`scope-boundaries.md` should answer:

- What is in MVP?
- What is explicitly out of MVP?
- Which future ideas are acknowledged but not being built yet?

`assumptions.md` should separate:

- product assumptions
- business assumptions
- technical assumptions
- user behavior assumptions

`open-questions.md` should track:

- owner
- status
- decision needed
- impact if unanswered

## Architecture Documentation v2

Do not create detailed architecture docs yet.

Start with one lightweight file:

```text
docs/decision-log.md
```

Use it to capture early decisions in this format:

```text
## Decision: <title>

Status: Proposed | Approved | Rejected | Superseded
Date: YYYY-MM-DD
Owner: CTO | Product Owner | Engineering

Context:
Decision:
Reason:
Consequences:
Open follow-ups:
```

Later, if the decision log grows too large, split major decisions into ADRs.

This avoids overengineering the documentation system itself.

## Development Workflow v2

Day 0 workflow should be simple:

1. Product Owner defines the goal.
2. CTO approves architectural direction.
3. Engineer proposes implementation approach.
4. Engineer implements only after approval when architecture is affected.
5. Changes are reviewed before merge.
6. Decisions and assumptions are updated when they change.

Do not formalize a heavy release process yet.

## Git Strategy v2

Recommended:

- `main` remains stable.
- Work happens on short-lived branches.
- Branch prefix: `codex/` for AI-assisted engineering work.
- PRs are required once implementation begins.
- Squash merge is preferred initially.
- Commit messages should be clear and conventional where useful.

Do not introduce complex branching models such as Git Flow.

Recommended branch examples:

```text
codex/add-day-zero-docs
codex/define-product-scope
codex/record-architecture-decision
```

## Coding Standards v2

Do not create stack-specific coding standards yet.

For now, document only universal standards:

- keep code readable
- prefer simple designs
- avoid unnecessary abstractions
- name concepts using the product glossary
- keep business rules testable
- justify dependencies
- avoid unrelated refactors
- update documentation when behavior or decisions change

Detailed standards should wait until the stack is approved.

## Recommended Repository Recommendations v2

For Day 0, create only:

```text
/
  README.md
  docs/
    project-brief.md
    scope-boundaries.md
    assumptions.md
    open-questions.md
    decision-log.md
    ai-collaboration.md
```

Recommended order:

1. Replace the temporary README with a short project overview.
2. Create `project-brief.md`.
3. Create `scope-boundaries.md`.
4. Create `assumptions.md`.
5. Create `open-questions.md`.
6. Create `decision-log.md`.
7. Create `ai-collaboration.md`.

Do not create application, package, service, infrastructure, or script folders yet.

Do not choose frameworks yet.

Do not create detailed architecture documents yet.

## Open Questions for CTO / Product Owner

1. Is the first MVP a venue presentation product with reservation as optional, or must reservation be included in the first release?
2. What is the first digital venue experience: photos, interactive floor map, 3D tour, curated profile, or another format?
3. Is the first user journey visitor-first or business-admin-first?
4. Will businesses self-onboard in MVP, or will onboarding be manual?
5. Should architecture begin as a modular monolith, or does the CTO want another starting model?
6. Is the repository intended to be a monorepo?
7. What stack constraints already exist, if any?
8. What deployment target is preferred?
9. What country or market is first?
10. What compliance or data privacy constraints apply?

## Final Recommendation

Approve a minimal Day 0 documentation structure only.

The repository should first capture product truth, assumptions, open questions, and decision process. Implementation structure should wait until the CTO approves architecture and stack.

This reduces complexity while improving maintainability because future engineers will know not only what was decided, but what was deliberately left undecided.
