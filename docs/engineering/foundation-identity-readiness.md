# Foundation and Identity Readiness Decisions

**Status:** Decisions approved from the readiness review. D-01 was already established; D-02 through D-07, D-09 and D-10 are approved with the conditions below. D-08 is the approved incremental-dependency plan.
**Scope:** D-01 through D-10 were approved in the readiness review. Foundation has now been implemented and verified; Identity remains planning only. No product feature implementation is included.

## 1. Decisions and recommendations

### D-01 — Identity persistence model (confirmed)

**Options**

1. **Persistent per-device sessions with rotating refresh tokens.** Store session state and hashed token history in PostgreSQL; a session is the token-family boundary.
2. **Stateless refresh tokens or no persisted refresh tokens.** Less schema and transactional work, but conflicts with confirmed HttpOnly-cookie refresh, rotation/reuse detection, per-session revocation and the established System Design.

**Decision:** Option 1, already established by `SYSTEM_DESIGN.md` §13. PostgreSQL persistence supports logout, rotation, reuse response and session listing. The schema is reconciled in `db.md`; this adds tables and transactions but no new infrastructure.

**Implementation consequence:** A refresh token belongs to one session. Store only its cryptographic hash; rotate atomically; revoke the session on logout/reuse/reset. Keep one unconsumed, unrevoked token per session. The session row is the family-level revocation boundary.

### D-02 — Access-token revocation behavior (approved with conditions)

**Options**

1. **Stateless access JWT until its 10-minute expiry.** Logout revokes the persisted refresh session and clears the browser's tokens, but a copied access token may still work until expiry. This is simple and avoids a database lookup on every request.
2. **Bind access JWT to the persisted session.** Include a session ID claim and verify that the session remains active for protected requests. Logout/reset/reuse revocation takes effect immediately, at the cost of one indexed session check per authenticated request and dependence on PostgreSQL availability.

**Decision:** Option 2 for protected endpoints. The already-selected session table makes the check direct, and Fixious handles personal report data and platform-admin actions. A short-lived token remains useful, but is not the only revocation control. Do not cache session status without measured need and a safe invalidation design.

**Conditions:** Validate JWT, session status and attach one trusted principal in a centralized authentication guard/shared mechanism; feature modules must not implement divergent session checks. Protected requests fail closed if PostgreSQL session validation is unavailable. Keep health endpoints outside authenticated session checks.

**Implementation consequence:** Add a session identifier claim to the access token; test logout, password reset and reuse revocation against an already-issued access token, and test that database failure denies protected requests.

### D-03 — Authorization matrix (approved)

**Options**

1. **Broad organization-admin authority:** organization admins can manage every organization member, department, report and activity in their organization. This is convenient but over-grants access, conflicts with department-scoped report work, and assumes unresolved additional-member rules.
2. **Least privilege by role and resource scope:** organization admins manage their verified organization and its activities; department staff access reports assigned to their department; citizens access their own and public records; platform admins perform platform-wide operations. A user may hold multiple roles, and permissions are the union of independently granted roles.

**Decision:** Option 2. It fits the PRD's scoped memberships and least-privilege requirement, protects report privacy, and avoids inventing a broad tenant-admin privilege. An organization-admin role does not grant report access unless the user also has an explicitly authorized department-staff membership/assignment. Until additional-member rules are approved, only the workflow-approved first manager can receive `ORG_ADMIN`.

| Capability / resource | Citizen | Organization Admin | Department Staff | Platform Admin |
|---|---|---|---|---|
| Own account and sessions | Manage own account/sessions | Same | Same | Same; platform-wide account management is separately audited |
| Public reports | Read privacy-safe public projections | Same | Same | Read/review |
| Create / read own report | Create and read own | Same | Same | Same as an ordinary user |
| Private report | No MVP private-report access; later only as reporter | No access from org role alone | Later only if responsible and explicitly permitted | Operational access under audit, as PRD allows |
| Review / assign reports | No | No from org role alone | Read/update reports assigned to own department; cannot assign/reassign | Review, confirm category, assign/reassign to responsible department/staff |
| Report status | No update | No from org role alone | Update only assigned report within approved transition rules | Platform review/administrative actions within approved transition rules |
| Organization application | Submit own; read own status | No | No | Review, request info, reject/verify organization and separately approve nominated first manager |
| Organization profile / departments | No | Manage own verified organization and basic departments, subject to membership rules | No org-wide management | Platform oversight; changes audited |
| Add / change organization members | No | **Not granted until member-admission policy is approved** | No | Platform intervention only through an approved, audited workflow |
| Activities | Browse/apply as citizen | Create/publish/manage own organization's activities and review its applications | No | Platform oversight/moderation as specified |
| Applications | Submit and view own | Review applications for own organization's activities | No | Platform oversight; not ordinary application operator |
| Categories / platform settings / audit | No | No | No | Platform-wide management/read, with sensitive access audited |

**Conditions:** Enforce permissions in use cases/shared policy, not only controller guards or frontend navigation. Multiple roles grant the union of their permissions, but every permission remains scoped to resource organization, department, ownership and assignment. Tests must cover cross-organization access, cross-department access, and multi-role users without scope bypass.

**Implementation consequence:** Each use case uses explicit permission checks and safe projections. The matrix does not settle unresolved report transitions, university affiliation, moderation details, or later member admission.

### D-04 — Unverified-account behavior (approved)

**Options**

1. **Require verification before issuing an authenticated session.** Create the account as `PENDING_VERIFICATION`; permit only registration, verification request/confirmation and resend. This is simple and prevents unverified accounts from reaching protected workflows, but email delivery delay blocks all signed-in work.
2. **Issue a restricted pre-verification session.** Permit a narrow authenticated state for verification/resend and perhaps profile correction. This improves recovery from typos but adds another authorization state to every route and token.

**Decision:** Option 1 for the MVP. Registration clearly instructs the user to verify their email. Create accounts as `PENDING_VERIFICATION`; transition to `ACTIVE` only on successful verification. Do not issue a session for unverified or suspended accounts. Login and verification-resend responses must not disclose whether an arbitrary email address is registered. Suspension overrides verification state for access.

**Implementation consequence:** `users.account_status` defaults to `PENDING_VERIFICATION`. Registration, verification, login and protected-route tests cover the `PENDING_VERIFICATION → ACTIVE` transition and suspension override. Verification email delivery uses the approved local SMTP sink during development.

### D-05 — Browser/API topology, refresh cookie, CORS and CSRF (approved with conditions)

**Options**

1. **Same-origin production app/API, with a development Vite proxy.** Serve `/api` through the frontend origin or reverse proxy. This removes routine production CORS configuration and is easiest to secure, but deployment must configure the proxy; Vite development needs a proxy or local origins.
2. **Separate frontend/API origins.** Easier to host independently, but requires exact credentialed CORS allowlists and careful cookie/CSRF policy; cross-site hosting may require `SameSite=None` and `Secure`.

**Decision:** Option 1 in production; use Vite's `/api` proxy locally. If hosting later makes separate origins necessary, keep them same-site where possible and explicitly re-review the cookie policy. This best matches System Design's same-site preference and avoids adding a gateway service—the reverse proxy is deployment configuration, not a new application architecture.

**Approved browser defaults:**

- Access JWT remains in React memory and is sent as `Authorization: Bearer`; do not put it in local/session storage.
- Refresh cookie is host-only, `HttpOnly`, `Secure` in production, `SameSite=Lax`, and scoped to `/api/v1/auth/refresh`; no broad `Domain` attribute. Local HTTP may disable `Secure` only in development. This prevents routine API calls from carrying the cookie.
- Fetch uses `credentials: 'include'` only for refresh/session-cookie operations. Do not send credentials to arbitrary origins.
- Production allows the single app origin. Local development allows only the exact configured Vite origin, with credentials enabled only as required. Never use wildcard `Access-Control-Allow-Origin` with credentials.
- Require an exact trusted `Origin` check and a custom `X-CSRF-Protection` header on every cookie-authenticated state-changing endpoint. Reject missing/untrusted origin on those browser-only endpoints. CORS preflight must allow only the trusted origin, methods and headers. `SameSite` is an additional defense, not the only CSRF control.

**CSRF options:** exact Origin + custom header is simple for the JSON SPA and depends on a strict CORS allowlist; a synchronizer/double-submit token adds a token lifecycle and more state but can be useful if form-based or cross-site clients are later added. Recommend Origin + header for the current SPA; revisit if deployment/client topology changes. Neither option protects against XSS.

This recommendation follows OWASP's API guidance that custom headers can prevent cross-origin form submission when CORS is strict, and its warning that CORS alone is not a CSRF defense ([CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [CORS Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/CORS_Security_Cheat_Sheet.html)). Cookie-authenticated state-changing routes must reject form-simple content types and validate the exact origin; header presence alone is not proof of trust.

**Conditions:** The reverse proxy must preserve the expected public host/origin and must not expose the backend directly. Verify the real production proxy and browser cookie behavior before release. This is a deployment acceptance gate; the provider remains unselected.

**Implementation consequence:** Configure the local Vite proxy and environment-specific origin policy. Test cookie/CSRF behavior for every cookie-authenticated state-changing endpoint and test the production reverse proxy before release; do not commit production origins or secrets.

### D-06 — Password recovery scope (approved)

**Options**

1. **Include basic forgot/reset in the seven-day Identity slice.** It reuses email delivery and hashed single-use token patterns, and matches System Design's Identity responsibilities, but adds implementation and test work.
2. **Defer forgot/reset to days 8–15.** Keeps the seven-day demo focused on the two core journeys, but leaves users dependent on administrator intervention after losing a password.

**Decision:** Option 1, limited to the already specified flow: generic forgot response, hashed single-use token expiring after 30 minutes, reset, and revocation of all existing sessions. No recovery questions, SMS, support workflow or extra identity providers. A verified email channel is already needed for registration; adding reset is incremental and makes the account usable without an operator.

**Condition:** Consume the reset token, update the password, and revoke sessions atomically in one transaction.

**Implementation consequence:** Include `password_reset_tokens` and reset endpoints in Identity; test enumeration resistance/token replay and transaction rollback. Recovery is part of the Identity MVP.

### D-07 — Initial rate limits (approved with conditions)

**Options**

1. **Strict limits:** login 5 failed attempts/account/15 min; registration 3/IP/hour; resend/reset 2/account/hour. Stronger against bursts but more likely to block legitimate shared-network users or enable temporary account denial.
2. **Moderate dual limits:** login 10 failed attempts/account/15 min and 30 attempts/IP/15 min; registration 5/IP/hour; verification resend 3/account/hour and 10/IP/hour; password reset 3/account/hour and 10/IP/hour. Better usability, while account and IP buckets together resist simple distributed and single-source abuse; still requires monitoring and tuning.

**Decision:** Option 2 as an initial configurable baseline. Key account/email buckets by a keyed hash of the normalized identifier, not raw email. Return `429` with `Retry-After`; do not permanently lock or change `account_status` due to failed logins. Use generic responses for registration, resend and reset to limit account discovery. Track failed login attempts separately from successful requests. These are starting limits, not externally validated capacity thresholds; monitor and tune before production.

**Conditions:** Initial deployment is a single API process; in-memory throttling is an acceptable first layer. Before running multiple API replicas, shared rate-limit storage is mandatory. Never claim in-memory counters coordinate across replicas. Do not add Redis. Monitor and tune limits before production.

The dual account/IP buckets and caution against permanent account lockout follow OWASP authentication and anti-automation guidance ([Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [Bot Management and Anti-Automation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Bot_Management_and_Anti-Automation_Cheat_Sheet.html)). The numeric thresholds above are Fixious starting proposals, not OWASP-prescribed values.

### D-08 — Minimum Foundation dependencies/configuration (approved)

**Options**

1. **Install all approved app libraries at once.** Gives later features a ready stack but adds unused dependencies before any caller exists.
2. **Install only Foundation dependencies, then Identity dependencies when used.** Keeps the change small and matches the instruction to avoid unnecessary dependencies; may require a later focused manifest update.

**Decision:** Option 2. Check the existing manifests first and add only dependencies needed by the current slice. Preserve all approved selections while avoiding unused packages; this plan does not instruct the Foundation task to install Identity dependencies.

| Stage | Minimum package/configuration |
|---|---|
| Foundation backend | `@nestjs/config`; `@nestjs/typeorm`, `typeorm`, `pg`; `class-validator`, `class-transformer` for the specified Nest DTO/ValidationPipe path. `crypto.randomUUID()` for request IDs; no package. |
| Foundation local DB | PostgreSQL Compose service with health check; `DATABASE_URL`; TypeORM migrations; `synchronize: false`; no Redis, broker, separate auth service or telemetry vendor. |
| Foundation API | `/api/v1`; validated environment config; request ID middleware; global DTO validation and structured error filter; simple health/readiness route. No Terminus package is needed for the small initial endpoint. |
| Frontend foundation | Native Fetch and React Context require no new packages. Add the already-selected React Router and TanStack Query when routes/server state are introduced. |
| Identity backend | `@nestjs/jwt` for the approved JWT design; maintained `argon2` package; `cookie-parser` plus its type package if required by the Express request adapter; `@nestjs/throttler` for baseline IP throttling. Account/email buckets need a small bounded counter keyed by HMAC; no additional package. Verify maintained Nest-compatible versions when implementing. |
| Identity frontend | Already-selected React Router/TanStack Query; add React Hook Form and Zod for registration/login/reset forms. Do not add Axios or Redux. |
| Identity mail | Keep provider behind an application boundary. Use the approved local SMTP mail sink with an SMTP client for development; no production mail vendor/credential until provider selection. |

**Identity/deployment environment values (not part of Foundation):** Identity will add the JWT signing secret, separate rate-limit HMAC key, and public app origin/base URL for links and proxy validation. Same-origin browser/API requests need no CORS allowlist; if the deployment changes to cross-origin, add exact origins and review credentials/CSRF first. Validate required values on startup, use local-only ignored `.env`, and keep secrets out of Git. Cookie `Secure` behavior is derived from environment, not a user-provided production toggle. Email host/from values are added with the mail adapter.

**Implementation consequence:** Preserve existing `frontend/`, `backend/`, `docs/` boundaries. Do not add a root workspace, Redis, queues, health-check package or styling framework unless a concrete implementation need appears.

### D-09 — JWT signing algorithm (approved)

**Options**

1. **HS256 with one high-entropy server secret.** Smallest option for the single NestJS API; only the API can sign or verify tokens. Secret rotation invalidates current access tokens, which have a 10-minute lifetime.
2. **Asymmetric signing (for example EdDSA or RS256).** Separate private signing and public verification keys make sense when multiple services need to verify tokens, but add keypair generation, storage, rotation and algorithm configuration.

**Decision:** Option 1 for the approved modular monolith. No separate service currently needs public-key verification. Use a cryptographically random secret of at least 256 bits, validate it at startup, keep it out of source control, and pin the accepted JWT algorithm in code/config so tokens cannot select it. Revisit only if independent verifiers are introduced.

**Implementation consequence:** Add the signing secret as a required production environment value; use a separate local-only development value. Token rotation requires a planned secret change, but the short access-token expiry limits normal rotation impact.

### D-10 — Development email delivery (approved)

**Options**

1. **Local SMTP capture service.** Identity sends through an SMTP adapter to a local mail sink, so developers can inspect verification/reset messages without logging raw links. Adds one development-only Compose service.
2. **Fake/logging mail adapter.** Avoids a service, but printing raw single-use links risks token exposure in terminal/build logs and makes end-to-end email behavior less realistic.

**Decision:** Option 1 for local development. Use the approved provider boundary and a standard SMTP client; the production email provider remains a separate deployment choice. This is the smallest safe way to exercise verification and recovery locally without selecting a vendor.

**Implementation consequence:** Add SMTP host/port and sender settings to local configuration, keep credentials/secrets out of Git, and do not log raw verification or reset tokens. Production Identity release still needs a selected email provider.

## 2. Foundation implementation checklist

- [x] Preserve approved React/Vite, NestJS/TypeScript, REST, PostgreSQL and TypeORM selections.
- [x] Add only dependencies needed by Foundation; verify Nest 12 compatibility.
- [x] Add local PostgreSQL Compose configuration and health check; no production secrets/default admin credentials.
- [x] Add `.env.example`, ignore local `.env` files, and validate Foundation's `NODE_ENV`, `PORT` and `DATABASE_URL`. Identity secrets and deployment origins remain for their owning slice; same-origin local routing does not require CORS.
- [x] Configure TypeORM migrations and disable synchronization; verified migration execution against an empty PostgreSQL database.
- [x] Configure `/api/v1`, DTO validation, request IDs, structured error mapping and health/readiness.
- [x] Add the Vite API proxy and centralized Fetch API client; React Router/TanStack Query remain deferred until routes/server state are introduced.
- [x] Document clean-clone local start and migration commands.
- [x] Verify both lockfiles with `npm ci`, backend build/lint/unit/e2e, frontend build/lint, Compose configuration and PostgreSQL health.
- [ ] Verify the real production reverse proxy and browser cookie behavior before release.

## 3. Identity implementation checklist

- [ ] Implement normalized unique users and pending/active/suspended lifecycle according to approved D-04.
- [ ] Hash passwords with Argon2id; enforce the already specified 12–128-character range and allow passphrases.
- [ ] Implement single-use hashed account verification tokens with the established 24-hour expiry.
- [ ] Implement login with account/IP rate limits, generic safe errors and no session for unverified/suspended accounts.
- [ ] Issue 10-minute access JWT in memory; use a host-only HttpOnly refresh cookie under the approved topology.
- [ ] Persist per-device session and refresh-token hashes; rotate atomically, handle concurrent refresh and commit family revocation on reuse. Centralized session validation fails closed when PostgreSQL is unavailable.
- [ ] Implement logout, logout-all, current user, session listing/revocation and password change as specified.
- [ ] Implement forgot/reset in the MVP; consume the 30-minute hashed single-use token, change the password and revoke all sessions atomically.
- [ ] Protect verification resend/login/reset by approved limits; use generic responses and do not store raw tokens.
- [ ] Enforce platform-admin MFA before production; never allow public self-assignment of platform roles.
- [ ] Cover unit, PostgreSQL integration, API and E2E behavior for token replay, rotation/reuse, account states, rate limits, ownership and denial paths.

## 4. Files and implementation boundary

### Decision and source documents

- `docs/engineering/foundation-identity-readiness.md` — this decision record and checklists.
- `docs/db.md` — reconcile the already-established persistent session, refresh-token and password-reset model.
- `SYSTEM_DESIGN.md` — record approved RBAC, unverified-account, cookie/CSRF and rate-limit decisions; narrow the identity table description.
- `docs/PRD.md` — remove refresh persistence from open decisions because System Design already establishes it.

### Foundation files changed in this pass

- `backend/src/config/`, `backend/src/common/`, `backend/src/health/`, `backend/src/database/data-source.ts`, `backend/src/app.module.ts`, and `backend/src/main.ts`.
- `backend/package.json`, `backend/package-lock.json`, and `backend/.env.example`.
- `compose.yaml`, `.gitignore`, `README.md`, and `backend/README.md`.
- `frontend/.env.example`, `frontend/vite.config.js`, and `frontend/src/api/client.js`.
- `backend/test/foundation.e2e-spec.ts` and Foundation unit tests.

No Identity routes, account tables/migrations, password/token logic, mail service, cookie/CORS/CSRF middleware or product screens were implemented. Existing frontend dependencies were sufficient; no frontend package was added.

### Deferred Identity implementation files

- Identity module/use cases/guards and entities/migrations under `backend/src/identity/` and `backend/src/database/migrations/`.
- Frontend routing, forms and Identity views under `frontend/src/`.
- Identity dependencies and tests, added only when implementing those paths.

## 5. Review gates

Foundation is complete within its boundary. Identity is the next slice after this Foundation passes; production hosting/proxy verification and admin MFA implementation remain release gates. **Item 5 remains pending and is not interpreted here.**
