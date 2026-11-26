# Fixious

<p align="center">
  <img src="Assets/fixious-logo-primary.png" alt="Fixious" width="420">
</p>

**Community coordination and civic issue management.**

Fixious is an early-stage project exploring how citizens, housing societies,
NGOs, community organizations, and relevant government departments can
coordinate around local concerns and community initiatives. Its scope and
workflows are still being defined.

The current requirements draft is in [docs/PRD.md](docs/PRD.md).

## Technology stack

| Area | Choice |
|---|---|
| Frontend | React |
| Backend | Node.js with NestJS |
| Database | PostgreSQL |
| ORM | TypeORM |
| API | REST |
| Authentication | JWT |
| Authorization | Role-based access control (RBAC) |

The React scaffold currently uses Vite for its development server and build.
The PRD specifies React and leaves this tooling choice open. Database, ORM,
authentication, and authorization integrations remain to be implemented.

## Project layout

- `frontend/` contains the React application starter.
- `backend/` contains the NestJS API starter.
- `docs/PRD.md` contains the requirements draft.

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

Agent skill guidance will be added after the team decides how to use skills in
this project.
