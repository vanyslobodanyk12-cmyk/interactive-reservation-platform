# Interactive Reservation Platform

An AI-first venue experience platform.

This project is not just a reservation system. The core product helps visitors understand and experience a physical venue before they arrive. Reservation is one capability at the end of that confidence-building journey.

## Product Loop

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

## Approved MVP Architecture

- Repository strategy: monorepo
- Application structure: one full-stack Next.js application
- Language: TypeScript
- Architecture style: modular monolith
- Database readiness: PostgreSQL-ready Prisma setup
- Media strategy: local module boundary only; real object storage is deferred
- AI operating layer: `/ai`

## Internal Modules

MVP modules live under `src/modules`:

- `business`
- `venue`
- `media`
- `public-experience`
- `reservation`
- `availability`

Each module is prepared for:

- `domain`
- `application`
- `infrastructure`
- `ui`

Business logic should not live directly inside route components.

## Local Setup

Install dependencies:

```bash
npm install
```

Create a local environment file:

```bash
cp .env.example .env
```

Set `DATABASE_URL` in `.env` when a local PostgreSQL database is available.

Validate Prisma setup:

```bash
npm run prisma:validate
```

Run the development server:

```bash
npm run dev
```

## Project Context

- AI operating layer: `/ai`
- Technical architecture proposal: `docs/architecture/technical-architecture-proposal.md`
- Product discovery workshops: `docs/workshops`
- Project constitution: `PROJECT_CONSTITUTION.md`

Every AI agent must begin by reading the relevant files in `/ai`.

## Deferred From MVP Scaffold

This scaffold intentionally does not include:

- authentication
- real reservation flow
- admin dashboard
- media upload
- real object storage
- full database schema
- payment or deposit logic
- analytics
- AI recommendations
- mobile app
- public external API
