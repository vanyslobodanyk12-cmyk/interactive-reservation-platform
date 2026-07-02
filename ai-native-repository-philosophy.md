# AI-Native Repository Philosophy

This proposal responds to the CTO correction:

> The project is not only AI-assisted. It is AI-first.

This changes the center of gravity.

The previous recommendations still treated AI as a collaborator that needs a guide. The CTO correction is stronger: the repository itself should be a collaboration environment for humans and AI.

AI context is not auxiliary documentation. It is part of the project's operating system.

## Core Idea

An AI-native repository is not just a place where code lives.

It is a structured memory system for a long-running human-AI engineering team.

Its purpose is to help future contributors, human or AI, understand:

- what the product is
- what the product is not
- what decisions were made
- why those decisions were made
- what assumptions are still unproven
- what language the team uses
- what engineering behavior is expected
- what changes require approval
- how to avoid repeating old debates
- how to safely continue work without a massive prompt

The repository should reduce dependency on conversation history.

If an AI agent joins the project in two years, it should not need a 50-message prompt to behave correctly. The repository should already contain the operating context.

## Principles

### 1. Context Is Source Code

AI context should be versioned, reviewed, and maintained like code.

If engineering rules, product language, or architectural decisions change, those changes should be committed and reviewed. Otherwise future AI agents will operate from stale assumptions.

### 2. Reasoning Matters More Than Conclusions

A decision without its reasoning is dangerous for AI.

Humans can often infer context from memory or politics. AI agents cannot. They need explicit reasoning:

- constraints
- rejected alternatives
- trade-offs
- consequences
- open follow-ups

### 3. Assumptions Must Be Labeled

AI systems are very good at filling gaps. That is useful, but risky.

The repository should clearly separate:

- approved decisions
- active assumptions
- rejected ideas
- open questions
- future possibilities

This prevents AI from treating speculation as architecture.

### 4. Product Language Must Be Protected

This product can easily collapse into "reservation system" thinking.

The repository must repeatedly encode the correct mental model:

> We are building a venue experience platform. Reservation is one module.

This belongs in AI-facing rules, product docs, glossary, architecture notes, and review criteria.

### 5. The Repository Should Onboard Agents, Not Just People

A human README answers:

> How do I run this?

An AI onboarding system answers:

- What am I allowed to change?
- What must I not assume?
- Which documents are authoritative?
- Who owns which decisions?
- What requires CTO approval?
- What product framing must I preserve?
- What risks should I watch for?

### 6. Small Durable Context Beats Large Prompts

Long prompts are fragile. They are not versioned well, they drift, and they disappear between tools.

The repository should provide stable, compact, high-signal context files that future AI agents can load quickly.

## Goals

The AI-native repository should:

- preserve product intent
- preserve architectural reasoning
- make decision authority explicit
- make assumptions visible
- make onboarding deterministic
- reduce repeated explanations
- reduce accidental architecture drift
- support both human readability and AI execution
- make future AI agents safer and more useful

## Constraints

The repository must avoid:

- excessive documentation
- duplicate sources of truth
- fake certainty
- premature architecture
- unapproved framework choices
- AI-generated structure that looks mature but is not backed by decisions
- treating speculative future needs as current requirements

AI-first does not mean complex.

It means context-rich, decision-aware, and explicit.

## Why Existing Repository Conventions Are Insufficient

Traditional repositories assume humans carry context outside the repo:

- product vision lives in meetings
- architecture reasoning lives in Slack
- trade-offs live in someone's memory
- onboarding happens through senior engineers
- decision history is fragmented across PRs, tickets, and docs

That model is weak for AI-first work.

AI agents do not share institutional memory unless we encode it. They do not reliably know which old decision is still valid. They may overfit to nearby code. They may generate structure that looks professional but violates product intent.

Existing conventions also treat documentation as secondary.

In an AI-first repository, documentation is operational infrastructure.

The repo should not merely store code. It should guide judgment.

## How AI-First Engineering Changes Repository Design

The repository should have two parallel but connected layers:

```text
human-facing layer
AI-facing operating layer
```

Human-facing docs explain the project naturally.

AI-facing docs define behavior, constraints, decision authority, and reasoning protocols.

A possible future shape could be:

```text
/
  README.md

  /ai/
    START_HERE.md
    TEAM.md
    CONSTITUTION.md
    PRODUCT_RULES.md
    ENGINEERING_RULES.md
    DECISION_PROCESS.md
    REVIEW_PROCESS.md
    TERMINOLOGY.md
    ASSUMPTIONS.md
    OPEN_QUESTIONS.md
    MEMORY.md
    workflows/
      new-feature.md
      architecture-change.md
      dependency-change.md
      refactor.md
      bugfix.md

  docs/
    product/
    architecture/
    engineering/
    decisions/
```

The exact structure matters less than the philosophy.

`/ai` should be the agent operating manual.

`docs/` should be the human-readable knowledge base.

They should reference each other, but not duplicate everything.

## Role of `/ai`

`/ai` should answer:

> How should an AI agent behave in this project?

It should include:

- team roles and authority
- non-negotiable product principles
- engineering principles
- decision process
- review process
- terminology
- known risks
- assumptions
- current open questions
- workflow instructions for common tasks

This is not marketing documentation.

It is behavioral infrastructure.

## Decision History

The CTO's ADR direction is correct.

Day 0 should use a simple decision log because decisions are still fluid.

Later, mature decisions should become ADRs.

Recommended lifecycle:

```text
Open question
↓
Proposed decision
↓
Approved decision in decision-log.md
↓
Repeatedly referenced / stable / architecture-shaping
↓
Promoted to ADR
```

This avoids premature ADR sprawl while preserving long-term history.

Every meaningful decision should capture:

- context
- decision
- why
- alternatives rejected
- consequences
- revisit trigger

The revisit trigger is especially useful for AI. It tells future agents when a past decision may no longer apply.

Example:

```text
Revisit if we support more than one venue category, introduce mobile apps, or need independent scaling of reservation workflows.
```

## Human and AI Collaboration Model

Humans provide authority, taste, business judgment, and final approval.

AI provides analysis, implementation, risk detection, documentation discipline, and continuity.

The repo should make this collaboration explicit.

Recommended authority model:

- Product Owner owns business goals and priorities.
- CTO owns architecture and technical strategy.
- Engineer / AI agent owns implementation quality and risk identification.
- AI may recommend changes.
- AI may challenge requirements respectfully.
- AI may not silently change architecture.
- AI may not treat assumptions as approved facts.
- AI must document reasoning when decisions change.

This should be encoded in `/ai/ROLES.md` or equivalent.

## Future AI Agent Onboarding

A future AI agent should follow a deterministic onboarding path.

Recommended onboarding sequence:

1. Read `/ai/README.md`.
2. Read `/ai/CONSTITUTION.md`.
3. Read `/ai/PRODUCT_BRIEF.md`.
4. Read `/ai/DECISION_RULES.md`.
5. Read `/ai/WORKFLOW.md`.
6. Read current assumptions and open questions.
7. Read recent decision history.
8. Inspect repository state.
9. Only then propose or implement work.

The goal is to prevent the agent from learning the project only from code shape.

Code shape can be incomplete, accidental, or outdated. The operating context must come first.

## Important Constraint

The AI-native layer must not become a second messy documentation universe.

It should be:

- short
- authoritative
- regularly reviewed
- linked to decisions
- updated when behavior changes
- strict about separating facts from assumptions

Too much AI documentation will become noise.

Too little will force giant prompts.

The right balance is compact operating context plus rich decision history.

## Recommended Philosophy Statement

The repository should eventually include a statement like this:

> This repository is designed for long-term collaboration between humans and AI agents. Code, documentation, decisions, assumptions, and operating rules are all first-class project assets. AI agents must use repository context before acting, preserve product intent, distinguish assumptions from approved decisions, and document reasoning behind meaningful changes.

## Final Recommendation

Do not think of `/ai` as documentation.

Think of it as the project's collaboration protocol.

Do not think of `docs/decisions` as bureaucracy.

Think of it as long-term memory.

Do not think of README as the main entry point.

For humans, README is the entry point.

For AI agents, `/ai/README.md` is the entry point.

The repository should be designed around durable context, explicit reasoning, and controlled change.

That is the real difference between AI-assisted and AI-first.
