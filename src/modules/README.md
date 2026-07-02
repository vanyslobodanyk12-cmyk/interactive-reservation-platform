# Internal Modules

This application is a modular monolith.

Modules are internal boundaries, not separate services, packages, or applications.

Each module should keep future work separated by responsibility:

- `domain`: product concepts and business rules
- `application`: use cases and product actions
- `infrastructure`: persistence or external adapters
- `ui`: module-owned UI components when needed

Do not place durable business logic directly inside `src/app` route components.

`src/app` should compose user-facing routes and call module application boundaries.
