# Fixious backend

The backend uses NestJS, TypeORM and PostgreSQL. Foundation provides `/api/v1`,
validated environment configuration, migrations, request IDs, DTO validation,
structured errors and health/readiness. Product routes and Identity are still
to be built.

## Run locally

From this folder, copy `.env.example` to `.env`, start the repository's local
PostgreSQL service, then install dependencies and start the development server:

```sh
Copy-Item .env.example .env
docker compose -f ../compose.yaml up -d postgres
npm ci
npm run db:migrations:run
npm run start:dev
```

The Vite development server proxies `/api` to this service. Health endpoints
are `/api/v1/health/live` and `/api/v1/health/ready`.

## Selected backend stack

- REST API with NestJS
- PostgreSQL database with TypeORM
- JWT authentication
- Role-based access control (RBAC)

Identity, JWT and RBAC are not implemented. See the approved
[product requirements](../docs/PRD.md) for the planned workflows.

## Other commands

- `npm run build` compiles the backend into `dist/`.
- `npm run start:prod` starts the compiled app.
