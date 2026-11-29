# Testing and verification

Choose verification from the behavior changed and the existing project scripts. Do not claim a check passed unless it ran successfully.

## Existing commands

Run commands from the indicated app directory:

| Area | Command | What it checks |
|---|---|---|
| Backend | `npm run build` | NestJS/TypeScript build |
| Backend | `npm run lint` | Oxlint on backend source and tests |
| Backend | `npm test` | Vitest unit tests |
| Backend | `npm run test:e2e` | Vitest e2e config |
| Frontend | `npm run build` | Vite production build |
| Frontend | `npm run lint` | Oxlint |

The root has no package manifest or unified verification script. The frontend has no configured test script. Do not invent one as part of an unrelated task.

## Choose focused evidence

- Test business rules at their decision boundary and integration behavior at the affected system boundary.
- For data changes, check constraints, migration behavior, and failure paths.
- For authorization, verify both allowed and denied access.
- For UI changes, verify the user workflow, responsive layout, keyboard/focus behavior, and relevant loading, empty, and error states.
- For documentation or harness-only work, validate file links, instruction consistency, and the Git diff; application tests are not a substitute for those checks.
