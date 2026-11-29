# Fixious frontend

The frontend is one React/Vite application with separate public-site and portal
route areas, using the approved React Router selection. The public landing page
and a truthful portal placeholder exist; authentication and portal workflows
are not implemented.

## Run locally

From this folder, install dependencies and start the development server:

```sh
npm install
npm run dev
```

## Available commands

- `npm run build` creates a production build in `dist/`.
- `npm run preview` serves the production build locally after a build.
- `npm run lint` checks the frontend source with Oxlint.
- `npm test` runs the frontend's Node test suite.

## Current status

The public site is under `src/features/public-site/`; `/` is the landing page
and `/sign-in` is an informational placeholder, not authentication. The portal
area is under `src/features/portal/`; `/portal/*` currently explains that the
signed-in portal is not available yet. These areas share one frontend build and
deployment. Follow the approved [PRD](../docs/PRD.md), [System Design](../SYSTEM_DESIGN.md),
and [design contract](../DESIGN.md) when implementing workflows.
