# Fixious

<p align="center">
  <img src="Assets/fixious-logo-primary.png" alt="Fixious" width="420">
</p>

**Community coordination and civic issue management.**

Fixious connects citizens, organizations and responsible departments through
civic reporting and community participation workflows. Its current product
scope and delivery requirements are defined in the PRD.

The product requirements and release scope are in [docs/PRD.md](docs/PRD.md). Architecture and API decisions are in [SYSTEM_DESIGN.md](SYSTEM_DESIGN.md), and the relational schema specification is in [docs/db.md](docs/db.md).

## Technology stack

| Area | Choice |
|---|---|
| Frontend | React (Vite starter) |
| Backend | Node.js with NestJS and TypeScript |
| Database | PostgreSQL |
| ORM | TypeORM |
| API | REST |
| Authentication | JWT |
| Authorization | Role-based access control (RBAC) |

The frontend uses React with Vite and JSX. Foundation now configures a local
PostgreSQL database, TypeORM migrations, `/api/v1`, request IDs, validation,
structured errors, health/readiness, and a same-origin development API proxy.
Product workflows, authentication and authorization are still unimplemented.

## Project layout

- `frontend/` contains the React public landing page and portal placeholder. See the [frontend README](frontend/README.md) for visitor interactions and local commands.
- `backend/` contains the NestJS API starter.
- `docs/PRD.md` contains the current product requirements.
- `SYSTEM_DESIGN.md` and `docs/db.md` contain the tracked system and database specifications.
- `DESIGN.md` records the approved design baseline and accessibility contract; page layouts still require validation against implemented screens.
- `DESIGN-DECISION-REGISTER.md` records approval state and deferred decisions.
- `docs/engineering/` contains shared agent and engineering guidance.

## Clone the repository

```sh
git clone https://github.com/AhmaadKaleeem/fixious.git
cd fixious
```

## Run locally

Copy the examples to local environment files, then start PostgreSQL and apply
the migration ledger. These files contain development settings only.

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
docker compose up -d postgres
```

Install and start the backend from `backend/`:

```sh
cd backend
npm ci
npm run db:migrations:run
npm run start:dev
```

Install and start the frontend from `frontend/` in a second terminal:

```sh
cd frontend
npm ci
npm run dev
```

Vite forwards `/api` to the local NestJS API. Liveness and PostgreSQL readiness
are available at `/api/v1/health/live` and `/api/v1/health/ready`. Foundation
does not yet create product tables; `db:migrations:run` initializes the
TypeORM migration ledger in an empty database.

See [AGENT-TOOLS.md](AGENT-TOOLS.md) for installed skill and tool guidance and
[AGENTS.md](AGENTS.md) for the shared agent instructions.
