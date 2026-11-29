# Frontend and UI guidance

The frontend is one React/Vite app with React Router route areas. `src/features/public-site/` owns the landing page, public navigation, and informational `/sign-in` placeholder. `src/features/portal/` owns the `/portal/*` placeholder; signed-in portal screens and workflows are not implemented. Both areas share one frontend build and deployment.

- Read `DESIGN.md` and `DESIGN-DECISION-REGISTER.md` before visual work. Preserve the locked identity and palette and use the approved baseline. Validate typography, spacing, navigation, and page composition against implemented screens before calling them visually validated.
- Preserve supplied files in `assets/`. Use the appropriate existing logo asset without editing its artwork.
- Use semantic controls, visible labels, keyboard support, visible focus, and text alternatives for map-based location tasks.
- Build only supported workflows and states. Do not create fake reports, timelines, metrics, maps, verification claims, or inert controls.
- Use [`AGENT-COMPLIANCE-CHECKLIST.md`](../../AGENT-COMPLIANCE-CHECKLIST.md) for substantial page changes. Keep icon-library, dark-mode, and Urdu/RTL work deferred unless the scope is explicitly updated.
