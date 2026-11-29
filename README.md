# Fixious

<p align="center">
  <img src="assets/fixious-logo-primary.png" alt="Fixious" width="420">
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

The frontend currently uses React with Vite and JSX. The backend is a NestJS
TypeScript starter. PostgreSQL, TypeORM, authentication, authorization, and the
Fixious workflows are specified but not yet implemented.

## Project layout

- `frontend/` contains the React application starter.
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

Install dependencies and start each app in a separate terminal.

```sh
cd frontend
npm install
npm run dev
```

```sh
cd backend
npm install
npm run start:dev
```

See [AGENT-TOOLS.md](AGENT-TOOLS.md) for installed skill and tool guidance and
[AGENTS.md](AGENTS.md) for the shared agent instructions.
