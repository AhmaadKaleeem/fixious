# Fixious agent instructions

Fixious is a responsive civic reporting and community engagement platform for Islamabad and Rawalpindi. `docs/PRD.md` is the current product source of truth; the starter apps do not yet implement it.

## Session startup

At the start of every Fixious chat, load and follow this file and `docs/engineering/principles.md` before acting. For frontend or visual work, load the design references listed below and invoke the available Impeccable and `design-taste-frontend` skills before changing UI. Follow their guidance within the approved Fixious design decisions. This startup rule applies to future chats in this repository.

## Read for every task

- [`docs/engineering/principles.md`](docs/engineering/principles.md) for shared engineering and agent principles.
- [`SYSTEM_DESIGN.md`](SYSTEM_DESIGN.md) §8 (architecture), §10 (module and route boundaries), §11 (layered module structure) and §17.3 (repository structure). The binding rules below summarize them; read the sections before planning any code change.

## Binding architecture rules

Check every task against these before starting. Stop and ask if a task would break one.

- **Repository:** one repo with `frontend/`, `backend/` and root docs. No new apps, `apps/` tree or second frontend.
- **Frontend:** one React/Vite JavaScript app, feature-oriented under `src/features/`. Public site and signed-in portal are separate route areas in that app, sharing only design tokens and the API client in `src/api/`.
- **Backend:** NestJS modular monolith, one feature module per business capability. Inside a module: `presentation/` → `application/` → `domain/` → `infrastructure/`. Add a layer only when it protects a real boundary.
- **Dependency direction:** domain and application code never import TypeORM, NestJS HTTP objects, provider SDKs or infrastructure. Infrastructure implements ports declared by inner layers.
- **Module ownership:** a module owns its tables and repositories. Other modules use its narrow application contracts, never its repositories.
- **Database:** Supabase Free hosting PostgreSQL as the system of record (`SYSTEM_DESIGN.md` §17.2.1). NestJS exclusively owns APIs, identity and authorization; no Supabase Auth, auto-generated APIs or browser access to tables. Supabase Storage, Realtime and pgvector only through adapters when a module needs them. All database changes via TypeORM migrations. No DB credentials or Supabase keys in frontend code or Git; pooled connections, never one per request.
- **Authorization:** enforced by the API in use cases or a shared policy layer. Frontend guards only shape navigation.
- **No external templates or copied apps:** university requirements rule out cloning or adapting third-party starters, admin templates or UI kits. Write Fixious screens and modules ourselves within the stack the docs already approve.

## Read when the task touches

- Skill invocation or codebase mapping: [`AGENT-TOOLS.md`](AGENT-TOOLS.md) and, for the full local inventory, [`docs/agent-skills-inventory.md`](docs/agent-skills-inventory.md).
- Product behavior and scope: [`docs/PRD.md`](docs/PRD.md). For architecture, APIs and security design, use [`SYSTEM_DESIGN.md`](SYSTEM_DESIGN.md).
- Source precedence and document ownership: [`docs/engineering/source-of-truth.md`](docs/engineering/source-of-truth.md).
- Database or persistence: [`docs/db.md`](docs/db.md); it is tracked and is authoritative for relational schema details.
- Backend code: [`backend/AGENTS.md`](backend/AGENTS.md) and [`docs/engineering/backend.md`](docs/engineering/backend.md).
- Frontend or visual work: [`DESIGN.md`](DESIGN.md), [`DESIGN-DECISION-REGISTER.md`](DESIGN-DECISION-REGISTER.md), [`docs/design-audit.md`](docs/design-audit.md), [`AGENT-COMPLIANCE-CHECKLIST.md`](AGENT-COMPLIANCE-CHECKLIST.md), and [`docs/engineering/frontend-ui.md`](docs/engineering/frontend-ui.md). Also load Impeccable's task-specific reference and craft-floor guidance and the `design-taste-frontend` skill before UI edits, when available.
- GSAP or Three.js motion work: when the guides are installed, consult the matching local skills listed in [`AGENT-TOOLS.md`](AGENT-TOOLS.md) before implementation; use the existing animation stack and dependencies unless the task establishes a need to change them.
- Security or data handling: [`docs/engineering/data-security.md`](docs/engineering/data-security.md).
- Tests or verification: [`docs/engineering/testing-verification.md`](docs/engineering/testing-verification.md).

## Working rules

- Keep each change focused on the requested outcome. Preserve unrelated edits and report unrelated issues separately.
- Treat confirmed requirements and locked design decisions as binding. Keep proposals and open decisions pending; ask before choosing when the choice changes product behavior or identity.
- Do not add product behavior, schema, API contracts, dependencies, or skills unless the task calls for them.
- Before finishing, check the relevant acceptance criteria, run only the verification appropriate to the task, and report commands and results accurately.
