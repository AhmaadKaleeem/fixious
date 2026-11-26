# Fixious backend

The backend is built with NestJS on Node.js. The current starter exposes
NestJS's default root route; Fixious API workflows are still to be built.

## Run locally

From this folder, install dependencies and start the development server:

```sh
npm install
npm run start:dev
```

## Selected backend stack

- REST API with NestJS
- PostgreSQL database with TypeORM
- JWT authentication
- Role-based access control (RBAC)

The starter does not yet connect to PostgreSQL or configure TypeORM, JWT, or
RBAC. See the [requirements draft](../docs/PRD.md) for the planned workflows.

## Other commands

- `npm run build` compiles the backend into `dist/`.
- `npm run start:prod` starts the compiled app.
