# Technical Architecture Proposal

## Purpose

This document proposes the first technical architecture for the MVP.

It translates the approved product architecture into a practical software structure while avoiding premature implementation complexity.

No project scaffold should be created until this proposal is approved.

## Product Context

The platform is AI-first and venue-first.

It is not just a reservation system.

The core product loop is:

```text
Business presents venue truth
↓
Visitor explores and builds confidence
↓
Visitor chooses a meaningful place or context
↓
Reservation preserves that context
↓
Operations protect the promise
```

The technical architecture must keep this loop visible in the codebase.

Reservation must remain downstream from venue confidence.

## 1. Repository Strategy

### Option A: Monorepo

Benefits:

- one source of truth for product, architecture, application code, and AI operating context
- easier AI-agent onboarding because context and implementation live together
- simpler cross-module refactoring during MVP
- easier shared types, validation rules, and test fixtures if needed later
- fewer coordination problems while the product shape is still changing

Costs:

- can become messy if boundaries are not explicit
- may encourage accidental coupling
- needs discipline around module ownership

### Option B: Separate Repositories

Benefits:

- strong separation between applications or services
- useful when teams, deployment lifecycles, or ownership are clearly independent
- can reduce blast radius for mature systems

Costs:

- too much coordination overhead for Day 0/MVP
- AI agents need more context from more places
- early product changes require multi-repository choreography
- encourages premature service thinking

### Recommendation

Use a monorepo.

Reason:

The product is still being discovered. The architecture needs strong internal boundaries, not separate repositories.

The monorepo should contain product memory, AI operating rules, architecture decisions, and implementation together so future AI agents can reason from a complete project context.

## 2. Application Structure

### Option A: Single Full-Stack Application

Benefits:

- simplest MVP deployment and local development
- fewer moving parts
- easier to preserve product flow from public experience to reservation
- faster iteration while domain rules are still stabilizing
- avoids premature frontend/backend contract design

Costs:

- requires discipline to keep business logic out of UI code
- can become tangled if modules are not structured intentionally

### Option B: Separate Frontend and Backend Applications

Benefits:

- clear separation between client experience and server responsibilities
- useful when multiple clients are already known
- backend can evolve independently

Costs:

- more overhead before MVP validation
- requires API design too early
- creates two deployment units before the product has proven the core loop

### Option C: Frontend + Backend + Shared Packages

Benefits:

- clean for mature multi-app platforms
- shared domain types and contracts can be reused

Costs:

- too much structure before implementation begins
- shared packages often become dumping grounds if boundaries are immature
- encourages architecture ceremony before product validation

### Recommendation

Use one full-stack application for MVP.

Do not create separate frontend/backend applications yet.

Do not create shared packages yet.

Reason:

The MVP must prove the product loop, not infrastructure sophistication. A single full-stack app can still contain strict internal technical modules.

## 3. Architecture Style

### Option A: Simple Layered Architecture

Benefits:

- easy to understand
- fast to implement
- familiar to many developers

Costs:

- layers can become too generic
- product modules may disappear into controllers/services/data folders
- weak protection against Reservation becoming the center

### Option B: Modular Monolith

Benefits:

- keeps one deployable system
- allows clear product module boundaries
- supports future extraction if a module truly needs independence
- avoids distributed-system complexity
- maps well to the approved conceptual architecture

Costs:

- requires naming discipline
- boundaries must be reviewed
- module dependencies must stay intentional

### Option C: Microservices

Benefits:

- independent scaling and deployment
- useful for mature domains with clear ownership and load profiles

Costs:

- premature for MVP
- creates operational complexity
- makes product iteration slower
- increases failure modes
- requires stable contracts before the domain is stable

### Recommendation

Use a modular monolith.

Reason:

The product needs modular thinking, not distributed deployment. A modular monolith gives us strong boundaries while preserving MVP simplicity.

## 4. MVP Module Mapping

The conceptual modules should not all become separate technical modules immediately.

### Core MVP Technical Modules

#### Business

Maps from:

- Business Management
- minimal Identity and Access

Owns:

- business identity
- venue ownership
- staff membership
- simple staff authority

Why core:

The business is accountable for venue truth.

#### Venue

Maps from:

- Venue Presentation
- Spaces
- Scenes
- Navigation Points
- Reservable Options

Owns:

- venue structure
- spaces
- scenes
- navigation points
- publication state
- reservable context

Why core:

This is the main product module. It must not be reduced to media or booking inventory.

#### Media

Maps from:

- Media

Owns:

- media asset records
- media ownership
- media truthfulness state
- usage by scenes

Why core:

Scenes require trustworthy source material.

#### Public Experience

Maps from:

- Public Experience

Owns:

- visitor-facing exploration flow
- selection of space/table/context
- transition into reservation
- fast path for visitors who already want to reserve

Why core:

This is where visitor confidence is created or lost.

#### Reservation

Maps from:

- Reservation
- Guest Context
- minimal Guest Communication

Owns:

- reservation lifecycle
- guest-selected context
- guest expectations
- distinction between preference and confirmed promise
- basic confirmation meaning

Why core:

Reservation completes the loop, but must not own venue experience.

#### Availability

Maps from:

- Availability and Operations
- Operational Blocks

Owns:

- what can be offered
- when it can be offered
- why something is blocked
- basic operational constraints

Why core:

Availability protects the restaurant from false promises.

### Supporting Responsibilities

#### Access Control

Keep inside Business for MVP.

Do not create a large role system yet.

#### Basic Guest Communication

Keep inside Reservation for MVP.

Do not create a standalone communication module yet.

#### Platform Administration

Keep manual or minimal for MVP.

Do not build a full platform-admin product yet.

### Future Technical Modules

Defer:

- advanced platform administration
- advanced guest messaging
- analytics
- AI recommendations
- multi-location business tools
- event venue workflows
- advanced media processing
- advanced staff permissions
- mobile-specific application layer

## 5. Technical Boundaries

### Business Module

Owns:

- business identity
- staff association
- venue ownership
- simple authority rules

Must not own:

- venue scene structure
- reservation status
- availability logic
- public visitor journey

### Venue Module

Owns:

- venue presentation
- spaces
- scenes
- navigation points
- publication state
- reservable options

Must not own:

- reservation lifecycle
- staff authentication
- operational blocks
- guest communication
- raw media storage behavior

Boundary rule:

Venue defines what can be meaningfully presented or offered. It does not decide whether a reservation can be accepted at a specific time.

### Media Module

Owns:

- media assets
- relationship between assets and venue representation
- asset truthfulness or retirement state

Must not own:

- scene meaning
- visitor journey
- availability
- reservations

Boundary rule:

Media supports venue truth. It does not define product meaning.

### Public Experience Module

Owns:

- visitor exploration
- visitor selection context
- experience flow
- fast path from discovery to reservation

Must not own:

- business rules
- reservation confirmation
- availability decisions
- media ownership
- staff workflows

Boundary rule:

Public Experience may ask other modules for truth. It must not become the source of truth.

### Reservation Module

Owns:

- reservation request
- reservation status
- guest expectations attached to reservation
- preference vs promise distinction
- manual reservation meaning

Must not own:

- scene navigation
- venue presentation editing
- media management
- availability source of truth
- business identity

Boundary rule:

Reservation preserves chosen context. It does not create venue desire.

### Availability Module

Owns:

- offerability
- operational blocks
- basic service capacity meaning
- availability changes caused by restaurant reality

Must not own:

- visitor psychology
- scene structure
- reservation lifecycle
- media truthfulness

Boundary rule:

Availability answers: "Can we honestly offer this now?"

It does not answer: "Should the visitor want this?"

## 6. Data Ownership

This is conceptual ownership only. It is not database design.

### Business Owns

- business profile
- venue ownership
- staff membership
- staff authority

### Venue Owns

- venue profile
- venue presentation
- spaces
- scenes
- navigation points
- reservable options
- publication status

### Media Owns

- media assets
- media metadata
- asset truthfulness status
- asset usage references

### Public Experience Owns

- visitor journey state only where needed
- selected context before reservation
- public presentation composition

It should not own durable business truth.

### Reservation Owns

- reservation lifecycle
- reservation status
- party/time intent
- guest expectation attached to reservation
- confirmed vs preferred context

### Availability Owns

- availability rules
- operational blocks
- capacity-related operational state

### Deferred Ownership

Future modules may own:

- analytics
- guest profiles
- advanced communication history
- AI recommendation feedback
- platform support actions

Do not introduce these ownership areas in MVP unless a validated requirement appears.

## 7. API Direction

### Option A: API-First

Benefits:

- clear contracts
- good for multiple clients
- supports future mobile and external integrations

Costs:

- forces contract design before product flow stabilizes
- can slow MVP iteration
- risks designing generic CRUD APIs instead of product workflows

### Option B: Frontend-Driven

Benefits:

- fast UI iteration
- easy for prototypes

Costs:

- business logic may leak into the UI
- module boundaries become weak
- harder to preserve product rules

### Option C: Backend-Driven Product Actions

Benefits:

- business rules stay server-side
- public experience can move quickly without owning core rules
- product workflows can be expressed as actions instead of generic CRUD
- future APIs can be extracted from stable use cases

Costs:

- requires discipline to avoid mixing view logic and domain logic

### Recommendation

Use backend-driven product actions inside the single full-stack application.

Do not design public external APIs yet.

Do not build generic CRUD endpoints as the product foundation.

Reason:

The MVP needs product workflows:

- publish venue presentation
- explore venue
- select context
- check availability
- create reservation
- block option
- update venue truth

The backend should own rules. The frontend should express the experience.

## 8. Authentication and Roles

### Visitor

MVP recommendation:

No required visitor account.

A visitor should be able to explore and reserve with minimal friction.

Reason:

Visitor confidence is the product. Account creation before trust would add friction.

### Business Owner / Manager

MVP recommendation:

Authenticated staff account with business ownership or management authority.

Capabilities:

- manage venue presentation
- manage availability
- view and manage reservations
- publish or unpublish venue experience

Do not split owner and manager too deeply in MVP.

### Staff

MVP recommendation:

Simple staff access for reservation and availability operations.

Capabilities:

- view reservations
- create manual reservations
- block tables/options
- update basic availability

Do not overbuild fine-grained permissions yet.

### Platform Admin

MVP recommendation:

Minimal platform admin capability.

Capabilities:

- activate/deactivate business if needed
- support troubleshooting
- review obviously unsafe or broken venue presentations if needed

Do not build a full admin console first.

## 9. Technology Stack

### Constraints

- Product Owner has WordPress experience and some Node.js experience.
- WordPress is rejected because this is a platform, not a traditional content website.
- The project is AI-first, so the stack should be easy for AI agents to inspect, modify, test, and reason about.
- The MVP needs a rich visitor experience, business workflows, reservation logic, media handling, and future mobile/API paths.

### Option A: WordPress

Strengths:

- familiar to the Product Owner
- fast for content websites
- mature plugin ecosystem

Weaknesses:

- poor fit for domain-rich product logic
- plugin complexity can hide business rules
- difficult to preserve modular domain boundaries
- risks becoming a website with booking plugins rather than a platform

Recommendation:

Reject.

### Option B: Laravel Full-Stack

Strengths:

- mature batteries-included framework
- strong conventions
- good for CRUD-heavy business applications
- official documentation covers many built-in concerns such as routing, auth, database, queues, notifications, and testing

Weaknesses:

- Product Owner has some Node.js experience, not PHP/Laravel
- AI-assisted frontend interactivity may be more direct in a TypeScript/React ecosystem
- richer venue exploration may require more frontend-heavy patterns

Recommendation:

Viable, but not preferred for this project.

### Option C: Separate React Frontend + Node Backend

Strengths:

- clear client/server separation
- backend can become independently deployable later
- familiar pattern for larger SaaS platforms

Weaknesses:

- too much structure for MVP
- requires API design too early
- increases development and deployment overhead
- encourages frontend/backend contract work before product flow is validated

Recommendation:

Defer.

### Option D: Next.js Full-Stack TypeScript App

Strengths:

- React-based rich visitor experience
- full-stack application model
- TypeScript across product logic and UI
- good fit for AI-assisted development because types and module boundaries are inspectable
- simple MVP deployment shape
- can later expose APIs or split services if proven necessary

Weaknesses:

- requires discipline to keep domain logic separate from UI components
- framework features can tempt overuse
- media-heavy experiences need careful performance and accessibility work
- backend complexity may eventually outgrow the single app if the platform becomes large

Recommendation:

Preferred stack for MVP.

### Recommended MVP Stack

Use:

- TypeScript
- Next.js full-stack application
- React for visitor and business interfaces
- PostgreSQL as the primary relational database
- Prisma ORM for type-safe database access
- a clear media storage boundary for future object storage
- framework-compatible session authentication
- Playwright for critical visitor journey testing when implementation begins

Rationale:

Next.js is officially positioned as a React framework for full-stack web applications and handles lower-level tooling so the team can focus on product work. React's own documentation recommends starting new React apps with a framework. Prisma provides type-safe access to PostgreSQL and other databases. PostgreSQL is mature, reliable, extensible, and capable of scaling with substantial data and concurrency.

Important constraint:

This is a stack recommendation only.

Do not design database tables yet.

Do not scaffold the app yet.

Do not add dependencies until the CTO approves this architecture.

## 10. MVP Simplification

Do not build these in the first technical version:

- separate frontend application
- separate backend application
- microservices
- shared package architecture
- public external API
- mobile app
- AI recommendations
- analytics dashboard
- advanced role/permission matrix
- persistent visitor accounts
- full platform admin console
- complex media processing pipeline
- 360-degree or panoramic scene engine unless manually validated as required
- table-level modeling for every venue
- deposits, payments, cancellation policies
- event venue workflows
- multi-location business tooling
- advanced guest messaging
- notification preference center
- automated content quality scoring

The first version should prove:

1. a business can create a truthful venue presentation
2. a visitor can explore and build confidence
3. a visitor can choose meaningful context
4. a reservation can preserve that context
5. staff can protect the promise with basic availability and blocks

## 11. Technical Risks and Mitigations

### Risk: Overengineering

Problem:

The project could turn every conceptual module into an app, service, package, or complex abstraction.

Mitigation:

Start with one full-stack app and internal technical modules. Split only when module responsibility proves large and stable.

### Risk: Module Sprawl

Problem:

Too many modules can make the MVP harder to understand.

Mitigation:

Use six core technical modules: Business, Venue, Media, Public Experience, Reservation, Availability.

Keep Guest Context inside Reservation initially, but preserve it as a named concept.

### Risk: Weak Boundaries

Problem:

Public Experience may start owning business rules, or Reservation may start owning venue context.

Mitigation:

Create explicit module boundary rules before implementation. Review PRs against those rules.

### Risk: Media Complexity

Problem:

Media handling can expand into processing, storage, optimization, moderation, and lifecycle problems.

Mitigation:

MVP should support truthful media assets simply. Advanced processing and moderation are deferred unless required for trust.

### Risk: Availability Complexity

Problem:

Availability can become a scheduling engine too early.

Mitigation:

MVP availability should answer only: "Can this reservable context be honestly offered at this time?"

Defer advanced pacing, capacity algorithms, and optimization.

### Risk: Reservation Promise Risk

Problem:

Visitors may interpret visible spaces or tables as guarantees.

Mitigation:

Reservation must distinguish:

- confirmed commitment
- preferred context
- illustrative venue context
- unavailable option

This rule belongs in domain logic, not only interface copy.

### Risk: Admin Complexity

Problem:

A full admin product could consume early development without proving visitor/business value.

Mitigation:

Use minimal platform administration until operational need is proven.

### Risk: Deployment Complexity

Problem:

Multiple apps, services, queues, and storage providers could slow MVP delivery.

Mitigation:

Use a single deployable application first. Add background workers, separate services, or specialized infrastructure only when actual load or workflow requires it.

### Risk: Framework Coupling

Problem:

Business rules could become tied to framework-specific request or rendering patterns.

Mitigation:

Keep domain logic in plain TypeScript modules with framework adapters at the edges.

### Risk: AI-Agent Drift

Problem:

Future AI agents may generate generic CRUD modules or reservation-first logic.

Mitigation:

Keep `/ai` operating rules and architecture docs close to implementation. Require AI agents to read them before changes.

## Sources Used for Stack Evaluation

- Next.js official documentation: Next.js is described as a React framework for full-stack web applications and includes App Router, server/client components, data fetching, route handlers, forms, testing, auth, and deployment documentation.
- React official documentation: React recommends starting a new React app with a framework.
- Prisma official documentation: Prisma ORM provides type-safe database access for PostgreSQL and other databases in Node.js environments.
- PostgreSQL official documentation: PostgreSQL provides mature data integrity, concurrency, reliability, security, extensibility, and scalability features.
- Laravel official documentation: Laravel provides broad full-stack framework capabilities, including routing, auth, authorization, queues, notifications, database, testing, and AI-related tooling.
- NestJS official documentation: NestJS provides server-side Node.js architecture concepts including modules, providers, guards, validation, OpenAPI, workspaces, and microservices.

## Final Recommendation

Recommended repository strategy:

Use a monorepo.

Recommended app structure:

Use one full-stack application for MVP. Do not create separate frontend/backend apps yet.

Recommended architecture style:

Use a modular monolith with explicit internal module boundaries.

Recommended stack:

Use TypeScript, Next.js, React, PostgreSQL, Prisma ORM, a clear media storage boundary for future object storage, simple session-based authentication, and Playwright for critical journey testing when implementation begins.

Recommended MVP module structure:

- Business
- Venue
- Media
- Public Experience
- Reservation
- Availability

Supporting responsibilities:

- Guest Context inside Reservation initially, preserved as a named domain concept
- minimal Access Control inside Business
- minimal Guest Communication inside Reservation
- minimal Platform Administration only if operationally required

What must be explicitly deferred:

- separate frontend/backend applications
- microservices
- shared package architecture
- public external API
- mobile application
- AI recommendations
- analytics
- advanced role system
- persistent visitor accounts
- full platform admin console
- complex media processing
- advanced availability engine
- payments/deposits/cancellation policies
- multi-location tooling
- advanced guest messaging

Wait for CTO approval before creating project structure or installing dependencies.
