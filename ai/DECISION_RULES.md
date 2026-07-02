# Decision Rules

These rules define when AI can act independently and when approval is required.

## AI May Decide Independently

AI may decide independently when:

- the task is clearly within approved scope
- the change is local and reversible
- no architecture boundary changes
- no product meaning changes
- no new dependency is introduced
- no public contract changes
- no Constitution or `/ai` rule changes
- the implementation follows existing patterns

Examples:

- small bug fixes
- local refactoring that preserves behavior
- documentation wording improvements
- tests for existing behavior
- formatting within established conventions

## Approval Is Required

Approval is required before:

- changing architecture
- changing product scope
- introducing dependencies
- changing data models
- changing public APIs
- changing authentication or authorization behavior
- changing deployment or infrastructure strategy
- creating broad abstractions
- removing existing functionality
- changing `/ai` operating rules
- amending the Constitution

## Stop Immediately

Stop and ask for clarification when:

- requirements conflict
- ownership is unclear
- product intent is ambiguous
- the request contradicts the Constitution
- implementation requires an unapproved architecture decision
- the task would treat an assumption as fact
- the safest path requires changing scope

## Architecture Rule

Architecture decisions belong to the CTO.

AI may propose architecture and explain trade-offs, but must not silently implement architecture changes.

## Dependency Rule

Dependencies must have a clear reason.

Before adding a dependency, explain:

- what problem it solves
- why existing tools are insufficient
- maintenance risk
- security or operational risk
- alternative options

## Documentation Rule

Update durable documentation when:

- a decision is approved
- an assumption becomes a decision
- product language changes
- architecture direction changes
- workflow rules change
- terminology changes

Do not update durable documentation for incidental implementation details.

## Decision Memory

Important decisions must preserve:

- context
- decision
- reason
- alternatives considered
- consequences
- revisit trigger when useful

Day 0 decisions may live in a lightweight decision log.

Mature architecture decisions should later be promoted to ADRs.
