# Fixious System Design

> **Status:** Tracked system-design authority. Product requirements and delivery scope are owned by `docs/PRD.md`; relational schema details are owned by `docs/db.md`.
> **Source note:** The system-design sections (architecture through implementation decisions) were converted from the local DOCX on 2026-11-29. Its product-requirements section is intentionally owned by `docs/PRD.md` and is not duplicated here. The DOCX is retained as an optional reference/export; this Markdown file is authoritative when they differ.
> **Decision note:** Apply the approved product and design decisions recorded in the PRD, `DESIGN.md`, and `DESIGN-DECISION-REGISTER.md`. Open implementation choices remain marked pending.

## Approved product constraints carried into system design

- Keep report visibility (`PUBLIC` or `PRIVATE`) separate from the anonymity preference. Public API projections never expose personal identity or contact details, regardless of either setting.
- During organization verification, a platform administrator records an explicit decision for both the organization and its nominated initial manager. The initial manager receives an active organization-admin membership only after both are approved.
- MVP reports use `SUBMITTED`, `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED`, and `REJECTED`. Status and assignment information/history are preserved from the MVP; future states remain extensible.
- A volunteer application is a request. Pending applications do not consume capacity. PostgreSQL atomically checks available capacity and approves/consumes one place in the same transaction. If full, the application remains pending and the approval attempt returns a conflict.
- The repository remains a single repo with its existing `frontend/`, `backend/`, and `docs/` layout. Do not reorganize it without an implementation problem that justifies the change.

These are product constraints, not new architectural proposals. The PRD and db.md hold the full requirements and persistence rules.

# 8. Architecture decisions and rationale

## 8.1 Selected architecture

| Concern | Selected approach | Why it fits |
| --- | --- | --- |
| Deployment architecture | Modular monolith | One deployable backend is simpler to build, test and operate for a small team. |
| Code organization | Feature-oriented modules | Business capabilities stay grouped; avoids global layers that scatter a feature across the codebase. |
| Internal structure | Layered architecture | Separates HTTP handling, use cases, domain rules and persistence. |
| Dependency boundaries | Hexagonal principles / ports and adapters | Core business logic does not depend directly on TypeORM, email provider or AI service. |
| Frontend organization | Feature-oriented React application | UI and API logic can be grouped by product capability. |
| Public site and portal | Separate route areas in the same React/Vite application | Distinct page shells and feature ownership, with shared brand tokens and API client; no second frontend deployment. |
| API style | REST | Resource-oriented workflows fit reports, organizations and activities; simple browser integration. |
| Database | PostgreSQL | Relational integrity, transactions, constraints and locking suit the domain. |
| ORM | TypeORM | Selected for NestJS integration, entity/repository patterns, migrations and transaction support. |

## 8.2 How the architecture styles fit together

Fixious deployment:       MODULAR MONOLITH
Code organization:         FEATURE-ORIENTED MODULES
Inside each module:        LAYERED RESPONSIBILITIES
Dependency direction:      HEXAGONAL / PORTS & ADAPTERS
External integrations:     ADAPTERS BEHIND PORTS

These are complementary decisions, not competing architecture styles.

## 8.3 System context

```text
Citizens / Organization staff / Platform administrators
                         |
                         v
                 React web application
                         |
                   HTTPS / REST
                   /api/v1/*
                         |
                         v
                  NestJS API process
                         |
       +-----------------+-----------------+
       |                 |                 |
   Identity         Reports          Activities
       |                 |                 |
   Organizations     Notifications       Audit
       |                 |                 |
       +-----------------+-----------------+
                         |
                TypeORM / PostgreSQL
                         |
          Outbox + background worker
             |           |          |
           Email      File store   AI adapter (later)
```

The diagram is logical. It does not imply separate services or separate databases. The initial system is one NestJS deployment and one PostgreSQL database with module-owned tables and explicit module contracts.

# 9. Technology selection and comparisons

## 9.1 Confirmed technology decisions

| Area | Selected | Alternatives considered / reason |
| --- | --- | --- |
| Frontend framework | React | Retained from project constraints; not being re-evaluated. |
| Routing | React Router | Selected in prior project planning; route guards are not security enforcement. |
| Server state | TanStack Query | Chosen over custom hooks or Redux-managed API data because it handles caching, deduplication, refetching and invalidation. |
| HTTP transport | Native Fetch + centralized API client | Chosen over Axios to avoid a dependency; shared error parsing, credentials and headers live in one client. |
| Shared client state | React Context | Chosen over Redux for small cross-cutting UI state; do not store server data here. |
| Forms | React Hook Form | Chosen over hand-built controlled forms/Formik to reduce repeated state and error handling in form-heavy workflows. |
| Frontend validation | Zod | Chosen over Yup/manual validation for TypeScript-first schemas and inferred types. |
| Backend | NestJS + TypeScript | Fixed project constraint; modules, controllers, providers and guards. |
| API | REST | Selected over GraphQL and gRPC because the browser-facing workflows are resource-oriented and do not require their additional complexity. |
| API versioning | URL path /api/v1 | Explicit, visible and easy to operate; no need to support multiple versions initially. |
| Successful responses | Direct resource responses | Chosen over a universal envelope to avoid unnecessary wrapping; collections carry pagination metadata. |
| API errors | Structured errors with code/details/requestId | Chosen over a message-only error to support field mapping and business-error handling. |
| Database | PostgreSQL | Fixed project decision. |
| ORM | TypeORM | Selected over Prisma, Drizzle and raw SQL as the main access layer for its NestJS integration and repository/migration support. |

## 9.2 API style comparison

| Option | Strengths | Trade-offs | Decision |
| --- | --- | --- | --- |
| REST | Simple resource model, HTTP semantics, easy browser tooling | Requires deliberate endpoint/response design; some screens need multiple calls | Selected |
| GraphQL | Client selects fields; useful for complex connected read models | More query authorization, caching and query-cost controls | Not needed initially |
| gRPC | Strong service contracts and efficient service-to-service calls | Less convenient for browser clients; extra tooling | Not justified for current monolith |

## 9.3 Database access comparison

| Option | Strengths | Trade-offs | Decision |
| --- | --- | --- | --- |
| TypeORM | NestJS integration; entities/repositories; migrations; transactions and locking support | Some advanced queries need explicit SQL; ORM can obscure query behavior | Selected |
| Prisma | Generated type-safe client and schema workflow | Separate schema workflow; advanced PostgreSQL features may need raw SQL | Not selected |
| Drizzle | SQL-like TypeScript query model; strong typing and control | Different patterns/ecosystem; still requires SQL fluency | Not selected |
| Raw SQL + driver | Maximum SQL control and transparent queries | More mapping and repetitive persistence code | Use selectively for specialized queries, not the primary abstraction |

TypeORM is an access tool, not a substitute for PostgreSQL knowledge. Critical integrity rules must be implemented with database constraints, transactions and appropriate locks. Use query builder or parameterized SQL when a complex query is clearer that way.

## 9.4 Additional tools and existing project choices

| Concern | Current decision |
| --- | --- |
| Vite | Selected; the existing React frontend is already built with Vite. |
| Styling | Use the existing CSS setup. Do not add a styling framework unless implementation exposes a concrete need. |
| Passport strategy | Candidate for NestJS integration; choose during Identity implementation if it fits the existing stack. |
| Argon2id library | Use a maintained Node package when Identity is implemented; benchmark its parameters. |
| NestJS Swagger / Throttler | Add only when the API or deployment needs justify them. |
| Image processing | Add a maintained image library only when media processing enters scope. |
| Redis / BullMQ / Kafka | Deferred. PostgreSQL outbox plus a simple worker is sufficient initially. |
| Object storage and email providers | Provider selection is deferred until deployment and media/email work require it; keep provider boundaries. |
| Docker Compose | Use if needed for reproducible local PostgreSQL; keep the setup aligned with the current repository. |
| AI service | Separate later project behind a stable API contract; it must not block core workflows. |

# 10. System boundaries and module ownership

| Module | Owns | Must not own |
| --- | --- | --- |
| Identity | Users, credentials, verification, password reset, sessions, refresh rotation, authentication | Organization memberships, reports, activity registrations |
| Organizations | Organizations, organization applications, departments, memberships, organization roles and affiliation verification | Password hashes, refresh-token rotation, report lifecycle |
| Reports | Civic reports, media metadata, comments/support, assignments, report status history and classification results | User credentials, organization internal repositories |
| Activities | Activities, registrations, capacity, approval/rejection and attendance | User credentials, email delivery |
| Notifications | In-app notifications, delivery attempts, templates and provider integration | Business decisions about whether a report is resolved |
| Audit | Audit records for consequential actions and access | Owning business entities and workflow decisions |
| Background | Outbox processing, retries and scheduled maintenance | Business data ownership; it executes module-defined jobs |
| Common | Cross-cutting primitives only (errors, IDs, time, request context) | Feature-specific business rules |

## 10.1 Cross-module communication

- A module owns its tables and repositories.
- Another module must not import or call the owner's internal repository.
- Expose narrow application contracts or query interfaces for cross-module needs.
- Use explicit contracts for operations that cross a module boundary.
- Use outbox events for reliable asynchronous side effects, not direct cross-module table writes.
- Keep synchronous calls inside the monolith when the caller needs an immediate business result; do not add a message broker for ordinary method calls.

## 10.2 Frontend route areas

The React/Vite frontend is one application with separate public-site and signed-in portal route areas. Keep their pages and layout components in feature-owned directories; share only cross-cutting design tokens and client infrastructure where needed. The public landing page and the portal must not become separate frontend deployments without a new architecture decision. The portal placeholder is informational only; Identity and portal workflows remain unimplemented.

When portal features are implemented, frontend route guards may shape navigation and user experience, but the NestJS API remains responsible for authentication and authorization on every protected operation. Keep public-site content and signed-in portal UI separate without duplicating the app runtime or violating backend module ownership.
# 11. Layered + hexagonal module structure

reports/
  presentation/       HTTP controllers, request DTOs, guards
  application/        use cases, orchestration, ports
  domain/             entities, value objects, policies, domain errors
  infrastructure/     TypeORM repositories, storage/email/AI adapters
  reports.module.ts

A small module does not need every folder on day one. Add a layer or port when it protects a real boundary or clarifies a responsibility.

## 11.1 Request flow

HTTP request
   -> Controller / DTO validation
   -> Application use case
   -> Domain rules and policies
   -> Port (repository / external service)
   -> Infrastructure adapter (TypeORM / provider)
   -> PostgreSQL or external system

## 11.2 Dependency rule

Domain and application code must not import TypeORM entities, NestJS HTTP request objects, provider SDKs or infrastructure implementations. Infrastructure implements ports declared by the inner layers. Controllers translate HTTP into application inputs and application results into HTTP responses.

# 12. API contract and conventions

## 12.1 URL and versioning

All public API endpoints use the `/api/v1` prefix. Examples: `/api/v1/auth/login`, `/api/v1/reports`, `/api/v1/activities/:activityId/applications`. Keep the version prefix even when the initial system has only one version.

## 12.2 HTTP methods

| Method | Use |
| --- | --- |
| GET | Read resources or collections; safe and idempotent. |
| POST | Create resources or execute explicit commands such as login, refresh or application submission. |
| PATCH | Partially update a resource. |
| PUT | Replace a resource only where full replacement semantics are intended. |
| DELETE | Delete/revoke a resource where deletion semantics are appropriate. |

## 12.3 Success response convention

Return direct resource representations. Do not wrap every response in `{ data: ... }`.

GET /api/v1/reports/123
{
  "id": "123",
  "title": "Broken streetlight",
  "status": "SUBMITTED"
}

Paginated collection endpoints return an explicit collection and pagination metadata. Exact property names should be standardized in the API contract; proposed shape:

```json
{
  "items": [],
  "pagination": {
    "page": 1,
    "limit": 20,
    "totalItems": 120,
    "totalPages": 6
  }
}
```

## 12.4 Error response convention

```json
{
  "statusCode": 400,
  "code": "VALIDATION_ERROR",
  "message": "Please correct the highlighted fields.",
  "details": [
    { "field": "title", "message": "Title is required." }
  ],
  "requestId": "req_123"
}
```

Use standard HTTP status codes. `code` is stable and machine-readable; `message` is safe for display; `details` is optional and field-oriented; `requestId` supports investigation. Never expose stack traces, SQL, secrets or internal provider errors.

## 12.5 API behavior

- Validate every request at the backend boundary.
- Use consistent pagination, filtering and sorting conventions.
- Use explicit DTOs for public request/response shapes; do not serialize ORM entities directly.
- Do not expose fields based only on frontend hiding; use server-side projections and authorization.
- Use request IDs in logs and error responses.
- Document status codes and business error codes for each workflow.
# 13. Identity and authentication design

Identity establishes the user and manages credentials/sessions. It does not decide organization-level permissions or report/activity access.

## 13.1 Decisions and status

| Concern | Baseline | Status |
| --- | --- | --- |
| Authentication | JWT access token + refresh session | Established |
| Access token storage | React memory | Confirmed |
| Refresh token storage | HttpOnly cookie | Confirmed |
| Access token lifetime | 10 minutes | Established baseline; validate before production |
| Refresh lifecycle | Rotate on successful refresh; token-family reuse detection | Established baseline |
| Session inactivity expiry | 30 days | Established baseline |
| Session absolute expiry | 90 days | Established baseline |
| Password hashing | Argon2id with benchmarked parameters | Established baseline |
| Password length | Minimum 12, maximum 128; allow passphrases | Established baseline |
| Email verification | Single-use, hashed token; 15-minute expiry | Product decision |
| Password reset | Single-use, hashed token; 30-minute expiry; revoke sessions | Established baseline |
| JWT signing | HS256 with a cryptographically random secret of at least 256 bits; algorithm pinned by the API | Approved; see `docs/engineering/foundation-identity-readiness.md` D-09 |
| Access-token revocation | Access token carries session ID; centralized guard checks active session on protected requests and fails closed if PostgreSQL is unavailable | Approved; see D-02 |
| Unverified accounts | No authenticated session until verification; registration gives clear verification instructions; login/resend do not disclose account existence | Approved; see D-04 |
| Rate limiting | Login: 10 failed/account/15 min and 30/IP/15 min; registration: 5/IP/hour; verification resend and password reset: 3/account/hour and 10/IP/hour | Approved initial limits; see D-07; monitor before production |
| Rate-limit deployment | One API process initially; in-memory throttling is not coordinated across replicas; shared storage is required before scaling | Approved operational condition; no Redis |
| MFA | Mandatory for platform admins before production; general MFA deferred | Established security baseline |

## 13.2 Browser token handling

React memory:
  access token (short-lived)

Browser-managed cookie:
  refresh token (HttpOnly; Secure in production; SameSite configured)

PostgreSQL:
  session record + hashed refresh token

React sends the access token using `Authorization: Bearer <token>`. The refresh cookie is never readable by application JavaScript and is scoped to the refresh endpoint; ordinary API calls use the access token, not cookie authentication.

## 13.3 Refresh rotation

- Each login creates a device/session record and a token family.
- Store only a cryptographic hash of the refresh token.
- On refresh, atomically verify the current token, consume it, and create its replacement.
- If an already-consumed token is presented again, revoke the affected token family/session.
- Commit the revocation before returning an error; do not roll back the security response.
- Use per-session family boundaries so one device's revocation does not log out unrelated devices.
- Coordinate concurrent refresh requests to avoid false-positive reuse detection and inconsistent cookie writes.
## 13.4 Cookies, CORS and CSRF

Use HTTPS in production. Configure the refresh cookie as HttpOnly and Secure, with an appropriate SameSite policy and narrow path. The approved deployment is same-origin for the browser; configure CORS only if a later hosting constraint requires another origin. Validate Origin and apply CSRF protection to every cookie-authenticated state-changing request. SameSite is an additional defense, not the only CSRF control.

### Approved browser/API defaults

These defaults were approved in the readiness review. Conditions and alternatives are recorded in [`docs/engineering/foundation-identity-readiness.md`](docs/engineering/foundation-identity-readiness.md).

| Concern | Approved default | Status / conditions |
|---|---|---|
| Production topology | Same-origin frontend and API path, with reverse proxy routing `/api` to NestJS; Vite proxies `/api` locally | Approved; production hosting still unselected |
| Refresh cookie | Host-only, `HttpOnly`, `Secure` in production, `SameSite=Lax`, path `/api/v1/auth/refresh`; no broad `Domain` | Approved |
| CORS | Same-origin deployment needs no browser CORS exception; if a separate origin is later required, use exact allowlist and credentials only where needed | Approved |
| CSRF | Exact trusted `Origin` plus required custom `X-CSRF-Protection` header on every cookie-authenticated state-changing route | Approved |

Access JWT remains memory-only and is sent as a Bearer token. Do not place it in browser local or session storage. A cross-site deployment would require a separate reviewed cookie/CSRF decision.

The login response for valid credentials on an unverified account does not issue a session and does not disclose registration state. The registration response clearly asks the user to verify email; verification resend remains generic. `SUSPENDED` overrides verification state for access.

The reverse proxy must preserve the expected public host/origin and must not expose NestJS directly. Verify the actual production proxy and browser cookie behavior before release. The single-process limit applies to the initial deployment; do not claim in-memory rate limits coordinate across replicas. Local Vite forwards `/api` to NestJS, so browser requests stay same-origin and need no CORS exception.

## 13.5 Identity module responsibilities

- Account registration and account status.
- Login, access-token issuance and token validation through one centralized guard/session check.
- Refresh, session listing, session revocation and logout.
- Password change, forgot-password and reset-password flows. Reset-token consumption, password update and session revocation commit atomically.
- Email verification request and confirmation.
- Return the authenticated principal/current-user identity.
Identity does not own organization profile, department membership, university affiliation or organization roles. Those belong to Organizations.

## 13.6 Proposed Identity endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | /api/v1/auth/register | Create account |
| POST | /api/v1/auth/login | Authenticate and create session |
| POST | /api/v1/auth/refresh | Rotate refresh token and issue access token |
| POST | /api/v1/auth/logout | Revoke current session |
| POST | /api/v1/auth/logout-all | Revoke all sessions |
| GET | /api/v1/auth/me | Return current user identity |
| PATCH | /api/v1/auth/password | Change password |
| POST | /api/v1/auth/email-verification/request | Send verification link |
| POST | /api/v1/auth/email-verification/confirm | Confirm email |
| POST | /api/v1/auth/password/forgot | Request password reset |
| POST | /api/v1/auth/password/reset | Set new password |
| GET | /api/v1/auth/sessions | List sessions |
| DELETE | /api/v1/auth/sessions/:sessionId | Revoke a session |

## 13.7 Identity data tables

| Table | Purpose |
| --- | --- |
| users | Account identity, email, password hash, account status and timestamps. |
| user_email_verifications | Hashed verification tokens, expiry and consumption state. |
| user_sessions | Per-device session, last activity, inactivity/absolute expiry and revocation. |
| refresh_tokens | Hashed token, session/family, rotation/replacement and use state. |
| password_reset_tokens | Hashed reset token, expiry and consumption state. |
| user_platform_roles | Platform-wide roles only; organization roles are owned elsewhere. |

These are logical table responsibilities. Final columns, indexes, uniqueness and foreign keys belong in `docs/db.md` and TypeORM migrations. A database constraint should ensure no more than one active refresh token exists for a session.

The relational definitions live in [`docs/db.md`](docs/db.md).

# 14. Data model and integrity rules

## 14.1 Core entities

| Domain | Core entities |
| --- | --- |
| Identity | User, platform role, email verification, session, refresh token, password reset token. |
| Organizations | Organization, organization application, department, organization membership, institutional affiliation verification. |
| Reports | Category, civic report, report media, comment, support, assignment, status history, classification result. |
| Activities | Activity, registration/application, attendance record. |
| Notifications | Notification, delivery attempt. |
| Audit/background | Audit log, outbox event, worker attempt/lease metadata where needed. |

## 14.2 Persistence rules

- Use UUID primary keys for externally referenced domain records unless the existing project schema establishes another consistent convention.
- Use foreign keys and unique constraints for relationships and uniqueness that must always hold.
- Use database migrations as the source of schema change history; do not rely on synchronize in production.
- Use transactions for multi-record business operations.
- Use explicit indexes for common list filters, ownership lookups and foreign keys.
- Use soft deletion only where a real retention or recovery requirement exists; do not apply it indiscriminately.
- Use UTC timestamps in storage and convert for display using the user's locale/time zone.
## 14.3 Important constraints

| Invariant | Enforcement |
| --- | --- |
| One account per normalized email | Unique constraint on normalized email. |
| No duplicate active activity application | Partial unique index or equivalent database-enforced strategy. |
| No over-capacity registration | Short transaction with row lock or atomic conditional update plus database constraints where possible. |
| Report status history is preserved | Append-only application behavior; history insert in same transaction as status change. |
| Assignment history is preserved | Assignment change and history record committed together. |
| Only one active refresh token per session | Database-enforced partial unique constraint/index. |
| Single-use verification/reset tokens | Atomic consumed-at update/conditional update; hashed token lookup. |
| Private report/media access | Server-side authorization checks on every read and media delivery path. |

The ORM does not replace database design. Use TypeORM for normal persistence and explicit SQL/query-builder operations when needed for locking, partial indexes or PostgreSQL-specific behavior.

# 15. Files, background work and notifications

## 15.1 File storage

Use a storage port so the application does not depend on a specific provider. The provider is still pending.

- Store file metadata and ownership in PostgreSQL; store binary objects in object storage, not as database blobs.
- Original report media remains private.
- Generate a public derivative only when the report's visibility and media policy allow it.
- Strip sensitive metadata such as EXIF location from public derivatives.
- Validate file size, content type and actual file signature; do not trust filename extensions.
- Use non-guessable object keys and authorized access or short-lived signed URLs.
- Track upload/processing state so failed derivative generation is visible and retryable.
## 15.2 Background processing

Start with a PostgreSQL outbox and a simple worker. Do not introduce Redis, BullMQ or Kafka without measured need.

Business transaction:
  1. write report/application/status change
  2. write outbox event
  3. commit

Worker:
  4. claim pending event
  5. call email/storage/AI adapter
  6. record success or failure
  7. retry with bounded backoff

The outbox prevents a committed business action from being lost when the process fails before an external notification is sent. Workers must be idempotent because delivery may be attempted more than once.

## 15.3 Notifications

- Notifications module owns in-app notification records and email delivery attempts.
- Business modules decide which domain event occurred; Notifications decides how to deliver it.
- Email failure must not roll back the business operation.
- Use bounded retries and a terminal failed/dead state with enough context for support.
- Do not put secrets or unnecessary personal information in notification payloads.
## 15.4 AI integration boundary

AI is a separate, later project. The core API should define a stable classification request/result contract. AI suggestions may include category, department, severity, confidence and explanation. They are advisory. A human reviews and confirms. AI unavailability or low confidence must not block report submission or fabricate an operational decision.

# 16. Security, audit and operational behavior

## 16.1 Authorization

Authentication identifies the user. Authorization decides whether the user can perform a specific action on a specific resource. A valid JWT does not grant access to every report, activity or organization.

- Use platform-level roles for platform-wide administration/moderation only.
- Use organization memberships and scoped roles for NGO, university and department actions.
- Check resource ownership, visibility, organization scope and action permission on the backend.
- Never trust a role, organization ID, owner ID or status supplied by the browser without server-side verification.
- Use least privilege and deny by default.

The following focused matrix is **approved**. Permission checks belong in use cases or a shared policy layer, not only in controllers or frontend navigation. Detailed options and approval conditions are in [`docs/engineering/foundation-identity-readiness.md`](docs/engineering/foundation-identity-readiness.md) D-03.

| Resource / action | Citizen | Organization Admin | Department Staff | Platform Admin |
|---|---|---|---|---|
| Account/session | Manage own | Manage own | Manage own | Manage own; platform account controls are separate and audited |
| Public reports | Read safe public projection; create/read own | Same citizen permissions | Same citizen permissions | Read/review |
| Private reports | Later: read own private report when that scope is enabled | No report access from org role alone | Later: only responsible assigned scope, subject to privacy/anonymity | Operational access as PRD permits; audit sensitive access |
| Report review/assignment | None | None from org role alone | Read/update assigned department reports; no assignment | Review, classify and assign/reassign |
| Organization verification | Submit/read own application | None | None | Review and decide org plus nominated initial manager separately |
| Organization/departments | None | Manage own verified organization and basic departments | None | Platform oversight/intervention, audited |
| Add organization members | None | Not granted until the member-admission policy is approved | None | Only through an approved, audited platform workflow |
| Activities/applications | Browse/apply; read own decisions | Manage activities and applications for own verified organization | None | Platform oversight/moderation |
| Categories/platform settings/audit | None | None | None | Platform-wide management/read, audited |

Permissions from multiple roles are additive, but each permission is checked against the resource's organization, department, ownership and assignment. An organization-admin role alone never grants report access; report work requires independently authorized department membership/assignment. Tests must cover cross-organization denial, cross-department denial, and multi-role users without scope bypass. The matrix does not settle the later report transition graph, university affiliation rules, or member-admission policy.

Identity centralizes authentication and persisted-session validation in one guard/shared mechanism that attaches the trusted principal. Protected requests fail closed when PostgreSQL cannot verify the session. Resource authorization runs in use cases/shared policy so controller guards or frontend navigation cannot replace organization, department, ownership and assignment checks.

## 16.2 Audit

Audit consequential operations: account/security events, organization verification, role changes, report assignment/status changes, moderation, activity capacity/approval decisions and administrative corrections. Audit records should identify actor, action, target, time and safe relevant context. Do not log passwords, tokens, reset links or sensitive full payloads.

## 16.3 Error handling and observability

- Use a centralized exception mapping layer to produce the selected structured error contract.
- Generate or propagate a request ID and include it in logs and error responses.
- Log errors with context sufficient for debugging, without leaking credentials or private report content.
- Distinguish expected business errors from unexpected server failures.
- Expose health/readiness checks appropriate to the deployment; do not expose internal diagnostics publicly.
# 17. Testing, deployment and delivery plan

## 17.1 Testing strategy

| Test type | High-value coverage |
| --- | --- |
| Unit | Domain transitions, capacity calculations, password/session policies, permission rules. |
| Integration | TypeORM repositories, constraints, transactions, refresh rotation, activity capacity concurrency. |
| API | Request validation, structured errors, authorization, visibility filtering and pagination. |
| End-to-end | Register/verify/login, submit/track report, organization verification, create activity, apply and approve. |
| Security regression | Private report access, anonymous identity leakage, token reuse, privilege escalation and rate limiting. |

Do not optimize for an arbitrary 100% coverage target. Prioritize the workflows where a defect causes privacy exposure, contradictory state, overbooking or unauthorized action.

## 17.2 Deployment baseline

- Use environment-based configuration; validate required variables at startup.
- Keep secrets out of source control and logs.
- Use HTTPS in production.
- Run database migrations as an explicit deployment step.
- Provide a reproducible local development setup using Docker Compose for PostgreSQL. The initial deployment runs one API process; shared rate-limit storage is required before adding replicas.
- In production route the public same-origin `/api` path through a reverse proxy to NestJS; preserve the expected public host/origin and do not expose the backend directly. Verify browser cookie and proxy behavior before release.
- Back up PostgreSQL and define a restore procedure before production data is accepted.
- Choose frontend hosting, API hosting, object storage and email provider based on actual cost, access and operational constraints; these providers are not selected in this document.

## 17.2.1 Hosted database: Supabase PostgreSQL (approved 2026-12-04)

Fixious starts on **Supabase Free**. PostgreSQL is the system of record. NestJS exclusively owns the application APIs, identity and business authorization; Supabase provides managed PostgreSQL plus optional platform services. Docker Compose PostgreSQL remains the reproducible local setup.

1. **PostgreSQL as the system of record.** Application data lives in standard PostgreSQL tables owned by NestJS modules (§10.1). Do not use Supabase-only schema features for application behavior.
2. **NestJS owns APIs, identity and authorization.** Browser clients talk only to the NestJS API under `/api/v1`, never directly to database tables. Do not use Supabase Auth, auto-generated REST/GraphQL APIs, Edge Functions or Row Level Security as the application's authorization layer.
3. **Optional Supabase integrations through adapters.** Supabase Storage, Realtime and pgvector may be introduced only when a module needs them, each behind an application port with an infrastructure adapter (§11), so domain and application code never import a Supabase SDK. pgvector is enabled through a TypeORM migration. Any browser-facing use (for example signed upload URLs or Realtime channels) must be issued and scoped by NestJS authorization and reviewed when the module is designed.
4. **Migrations.** Every database change, including extensions, goes through TypeORM migrations. No schema edits in the Supabase dashboard; `synchronize` stays off.
5. **Security.** Never put database credentials, connection strings, or anon/service-role keys in frontend code, the frontend bundle, or Git. `DATABASE_URL` and any service-role key live only in the backend's environment.
6. **Connection management.** Use a bounded TypeORM connection pool created once per process, sized within the plan's connection limit. Never open a database connection per request.
7. **Backups.** Free-tier availability is not a backup strategy. Set up independent backups and a tested restore procedure before accepting real production data.
8. **Upgrade path.** Upgrade to Supabase Pro (or move to another managed PostgreSQL provider) before the public production launch if free-tier limits conflict with reliability, backup or privacy requirements. Rules 1–4 keep a provider move to a connection-string change, data migration and adapter swap.
9. **Capacity.** Monitor database size, active connections, API latency and storage consumption.

## 17.3 Repository structure

The approved structure is one repository with the existing `frontend/`, `backend/`, and root documentation folders. Keep these boundaries. Do not split repositories or move them into a new `apps/` tree unless actual implementation needs demonstrate a problem with the current layout.

## 17.4 Implementation sequence

1. **Foundation:** configure local environment, PostgreSQL connection, migration workflow, API configuration, request IDs, validation, structured errors, and health checks in the existing repository.
2. **Identity:** complete registration, email verification, login, refresh/session handling, logout, and account security across frontend, backend, database, authorization, and tests.
3. **Organizations:** implement organization applications, explicit platform-admin verification of the organization and nominated first manager, scoped memberships, and required authorization.
4. **Civic reporting:** deliver report submission, public listing/detail, privacy-safe projections, assignment, status updates, and preserved status/assignment history.
5. **Volunteer activities:** deliver activity creation/discovery, applications, decisions, and PostgreSQL capacity enforcement during approval.
6. **Report lifecycle:** add later privacy controls, comments/support, reopening/withdrawal and expanded transitions as prioritized by the PRD.
7. **Activity management:** add editing/cancellation, capacity changes, withdrawals and attendance.
8. **Platform infrastructure:** add media, notifications, audit and background work as scheduled.
9. **Quality and release:** complete security, end-to-end and concurrency verification, responsive validation, deployment and documentation.

Each feature is a vertical slice: frontend, backend, database, authorization and relevant tests are completed before moving on. The 15-day target is a prioritization constraint; a working end-to-end MVP takes precedence over superficial completion of every later feature.

# 18. Open decisions and implementation checklist

## 18.1 Decisions still pending

| Decision | Status / next action |
| --- | --- |
| Organization evidence | Manual platform-admin verification is approved. Define evidence requirements when the organization application is implemented; the administrator must also explicitly approve the nominated initial manager. |
| Additional memberships | Define how organization managers add further members when that workflow is implemented. |
| University affiliation | Define accepted evidence and access scope before university-specific reporting. |
| Deployment topology | Same-origin app/API path is approved; select hosting and prove reverse-proxy/browser behavior before production release. Hosted PostgreSQL is Supabase (§17.2.1). |
| Database backups | Supabase free tier is not a backup strategy; establish independent backups and a tested restore before production data, and upgrade before public launch if free-tier limits conflict with reliability, backup or privacy (§17.2.1). |
| Object storage provider | Supabase Storage is an optional candidate behind a storage adapter (§17.2.1); confirm after cost, access and privacy review when media enters scope. |
| Email provider | Local SMTP capture for development is approved; select production provider for deployment. |
| Rate-limit storage at scale | Initial deployment is one API process; select shared storage before running multiple replicas. Do not add Redis without a separately approved need. |
| MFA implementation | Required for platform administrators before production; select implementation during Identity work. |
| Map/location provider | Decide when map integration is scheduled; text-based location remains available. |
| AI integration contract | Define separately with the AI project; core workflows must not depend on AI availability. |
| Design validation | The approved baseline is not visually validated until actual screens are reviewed against it. |

## 18.2 Before coding a feature

- Identify the requirement and acceptance condition.
- Confirm which module owns the data and business rule.
- Define the API contract and authorization requirement.
- Identify database constraints and transaction boundaries.
- Define loading, empty, error and success behavior in the UI.
- Add tests for the highest-risk invariants.
- Do not add a dependency or abstraction unless it removes a real problem.
## 18.3 Final engineering principle

Minimum unnecessary complexity, not minimum engineering quality. Keep the main path readable, isolate external systems, enforce important invariants in PostgreSQL, make failures explicit, and preserve module boundaries. Add complexity only when a real requirement demands it.

# Appendix A — Confirmed technology and architecture decisions

| Decision | Value |
| --- | --- |
| Deployment architecture | Modular monolith |
| Code organization | Feature-oriented modules |
| Internal architecture | Layered |
| Dependency principles | Hexagonal / ports and adapters |
| Backend | NestJS + TypeScript |
| Frontend | React |
| Routing | React Router |
| API | REST |
| API version prefix | /api/v1 |
| Success response | Direct resource responses |
| Pagination | Explicit metadata |
| Errors | Structured error code/details/requestId |
| Database | PostgreSQL |
| ORM | TypeORM |
| HTTP client | Fetch with centralized API client |
| Server state | TanStack Query |
| Shared client state | React Context |
| Forms | React Hook Form |
| Frontend validation | Zod |

# Authority and synchronization

- `docs/PRD.md` is authoritative for product behavior, priority, MVP/full-release scope, acceptance, and exclusions.
- `docs/db.md` is authoritative for relational schema, constraints, indexes, and migration guidance, consistent with this design and the PRD.
- `DESIGN.md` and `DESIGN-DECISION-REGISTER.md` govern visual and interaction decisions and their approval state.
- Update the owner document first when changing an approved decision, then reconcile dependent documents.
