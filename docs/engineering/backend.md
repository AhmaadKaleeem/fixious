# Backend guidance

The backend is a NestJS starter in `backend/`. Its current entrypoints are `src/main.ts` and `src/app.module.ts`; the sample root controller is not a Fixious API.

- Follow [`backend/AGENTS.md`](../../backend/AGENTS.md) for NestJS and local TypeScript/Vitest conventions.
- Follow [`docs/PRD.md`](../PRD.md) for product behavior and [`SYSTEM_DESIGN.md`](../../SYSTEM_DESIGN.md) for API and architecture decisions. Use [`docs/db.md`](../db.md) for schema constraints. Do not infer endpoints or authorization from the starter route.
- Keep module responsibilities and business decisions explicit. Put persistence, notifications, and provider calls behind the relevant boundary when those features are implemented.
- Validate all untrusted request data at the backend boundary and enforce authorization on the server.
- Keep provider-specific payloads out of domain-facing code. Avoid adding dependencies until the required capability and existing NestJS support have been checked.
