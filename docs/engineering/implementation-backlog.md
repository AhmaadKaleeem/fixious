# Fixious Implementation Backlog

**Status:** Planning backlog derived from the approved product and design sources. Foundation has been accepted; Module 1 public landing page is implemented and visually reviewed. Identity and domain workflows remain unimplemented.

## How to use this backlog

- Product scope, MVP/full-release boundaries and behavior come from [`../PRD.md`](../PRD.md). Architecture/API conventions come from [`../../SYSTEM_DESIGN.md`](../../SYSTEM_DESIGN.md), schema rules from [`../db.md`](../db.md), and UI behavior from [`../../DESIGN.md`](../../DESIGN.md) plus [`../../DESIGN-DECISION-REGISTER.md`](../../DESIGN-DECISION-REGISTER.md).
- The PRD's two end-to-end journeys and seven-day MVP boundary are the MVP target. The 15-day full-stack target is a prioritization constraint, not a promise that all work fits. Estimates below are rough engineering person-days, not calendar commitments.
- `MVP` means required for those two journeys. `Later` means days 8–15 or the separately scoped AI project. Anything marked **decision required** must be resolved before planning or coding that behavior. Do not infer a product rule from an API or schema convenience.
- API paths are exact only where the System Design lists them. Elsewhere, define the endpoint table and DTOs in the feature plan before implementation, following `/api/v1`, direct resource responses, pagination metadata, and structured errors.
- Each feature is a vertical slice across frontend, backend, persistence, authorization and relevant tests. “Unit / integration / E2E” below are backlog work; no tests were added or run for this planning task.
- **Parallel work:** only parallelize after the shared contract and ownership are agreed. Database migrations, shared API primitives, and cross-feature authorization rules are integration seams; do not let separate tasks edit these independently.

## Seven-module delivery plan

The approved MVP still includes both PRD journeys and targets seven calendar days; that target is aggressive. The approved full-stack target is 15 days. Neither timeline removes backlog acceptance criteria. Modules 1–7 organize MVP delivery; detailed slices below retain feature acceptance criteria and later enhancements. Parallel work is conditional on stable contracts and clear file/schema ownership.

| Module | Deliverable | MVP boundary | Depends on | Rough effort |
|---|---|---|---|---:|
| 1 | Public website and navigation | Editorial landing page, working section links, honest sign-in/report placeholder route; no account or product workflows | Accepted Foundation | 1–2 days |
| 2 | Identity and sessions | Registration, email verification, login, refresh rotation, sessions, logout, password recovery/change | Foundation; Module 1 shared navigation; approved Identity schema/policies | 3–5 days |
| 3 | Organization onboarding and verification | Organization application, manual verification, explicit first-manager approval, scoped memberships | Identity; approved admin authorization | 3–5 days |
| 4 | Civic report submission and discovery | Create and browse MVP reports with approved visibility/anonymity rules | Identity; report/API contracts | 3–5 days |
| 5 | Report review, assignment and tracking | Authorized review, assignment, status history, public progress | Module 4; authorization matrix and department relationships | 3–5 days |
| 6 | Community activities and capacity-safe applications | Verified organization activity publication and application requests with atomic PostgreSQL capacity checks | Modules 2–3; transaction contract | 3–5 days |
| 7 | Dashboards, integration and MVP regression | Role-appropriate entry views, cross-journey integration, accessibility/security/regression checks | Modules 2–6 | 2–4 days |

The estimates overlap selectively; they are person-day ranges, not a claim that seven calendar days is sufficient. Modules 3 and 4 can proceed in parallel after Identity's user contract, with separate migration ownership. Module 5 follows report intake. Module 6 follows verified organizations and uses one owner for capacity-affecting database work. Module 7 integrates after the end-to-end journeys work. Detailed later features (slices 6–11) remain outside the seven-module MVP unless already required by the approved PRD.
## Slice 0 — Foundation and clean-clone run path (MVP prerequisite)

1. **User story and objective.** As a contributor, I can run the frontend, backend and PostgreSQL-backed API from a clean clone so every later slice can be built and reviewed in the approved repo layout.
2. **Scope / exclusions.** Add only the setup needed for the selected React/Vite + NestJS + PostgreSQL/TypeORM stack, migration workflow, environment validation, `/api/v1`, request IDs, DTO validation, structured errors, health/readiness, and a centralized Fetch client. No product screens, Identity, production deployment vendor, or general-purpose platform framework.
3. **Acceptance criteria.** A lockfile-based install and documented clean-clone setup work; required backend configuration fails clearly when invalid; migration commands connect to an empty local PostgreSQL database with `synchronize: false`; API errors and request IDs follow System Design; health/readiness do not expose diagnostics; the Vite proxy and existing app commands work. Verified in Foundation pass.
4. **Frontend tasks.** Establish any minimum client configuration needed for API base URL and centralized Fetch/error handling; preserve the current Vite layout. No user journey UI in this slice.
5. **Backend tasks.** Configure Nest bootstrap for API prefix, environment config, validation, request ID propagation, structured exception mapping, and health/readiness. Establish TypeORM connection/migration commands without schema synchronization.
6. **Database and migrations.** Add reproducible local PostgreSQL configuration and an initial migration path. Do not create speculative feature tables. Resolve development provisioning approach within the already approved stack.
7. **API contracts / endpoints.** Health routes are `GET /api/v1/health/live` and `GET /api/v1/health/ready`; product routes use `/api/v1`. Errors use the structured error contract. These health endpoints expose operational status only and do not require Identity.
8. **Authentication / authorization.** No product endpoint is authorized yet; health endpoints expose only operational status. Protected-route baseline must deny by default once features arrive.
9. **Validation / errors.** Validate environment and request DTOs server-side. Common errors use stable `code`, safe `message`, optional field `details`, and `requestId`; no secrets or internal diagnostics.
10. **Tests.** Unit: error mapping and config validation. Integration: migration from empty PostgreSQL and connection failure. E2E: health/readiness and validation/error response shape.
11. **Edge cases / failures.** Missing DB/config, migration failure, duplicate request IDs, malformed DTOs, DB unavailable, readiness versus liveness behavior.
12. **Dependencies / parallelism.** First. Existing frontend visual clean-up and backend foundation can proceed in parallel only after a shared API/config contract is set; TypeORM and migration ownership must stay single-threaded. No feature implementation can safely start before database access and error/validation behavior exist.
13. **Effort / risks.** 2–4 days. Main risk: the repo has no database setup, root orchestration, or agreed local environment. Keep dependencies to the approved stack and justified security/validation packages.
14. **Definition of Done.** A clean clone can start services and run migrations with documented steps; the foundation tests pass; API conventions are centralized; no feature-specific schema or product behavior is invented.

## Slice 1 — Identity and sessions (MVP prerequisite)

1. **User story and objective.** As a citizen or organization applicant, I can create and secure one account, verify its email, sign in, manage sessions, and sign out.
2. **Scope / exclusions.** MVP registration, verification, login, refresh/session rotation, logout, current-user identity, account security and the approved basic forgot/reset flow. Reset uses a hashed single-use 30-minute token and atomically revokes sessions. MFA for platform administrators is a production requirement; no social login or general MFA.
3. **Acceptance criteria.** A unique normalized email maps to one account; new accounts begin `PENDING_VERIFICATION`, registration clearly instructs verification, login/resend do not disclose arbitrary account existence, and suspended status always denies access. Passwords meet the System Design baseline and are Argon2id hashed; access token is memory-only and short-lived; refresh session is HttpOnly-cookie backed and rotated; centralized session validation fails closed on DB failure; reset is generic and token consumption/password update/session revocation are atomic.
4. **Frontend tasks.** Registration, verification feedback, login, session refresh, logout and protected-route UX. Keep access token in memory; use centralized API client and accessible form/error/loading states. Route protection is UX only.
5. **Backend tasks.** Identity module/use cases, password hashing, single-use verification, JWT validation, session creation/rotation/reuse detection/revocation, account-status checks, centralized guards, safe authentication errors and approved initial rate limits: login 10 failed/account/15 min plus 30/IP/15 min; registration 5/IP/hour; verification resend/reset 3/account/hour plus 10/IP/hour. HMAC account keys; process-local counters are single-process only.
6. **Database and migrations.** Implement users, platform roles, verification tokens, session records, refresh token family/rotation state and password-reset records from reconciled `db.md`. Add normalized-email uniqueness and active-refresh-token/session constraints.
7. **API contracts / endpoints.** Use the listed proposals: `POST /api/v1/auth/register`, `/login`, `/refresh`, `/logout`, `/logout-all`; `GET /api/v1/auth/me`, `/sessions`; `DELETE /api/v1/auth/sessions/:sessionId`; `PATCH /api/v1/auth/password`; verification request/confirm and password forgot/reset routes exactly as in System Design. Confirm request/response DTOs and status codes in the Identity API plan.
8. **Authentication / authorization.** Register/login/verification/reset endpoints are public but rate-limited; session/password operations require the relevant authenticated user; session IDs must be owner-scoped; platform roles are assigned only through trusted administrative flows, never registration input.
9. **Validation / errors.** Enforce 12–128 character password bounds, valid normalized email, token expiry and single use. Registration gives verification instructions; login/resend/reset responses do not disclose whether an arbitrary email is registered. Map invalid credentials, expired/reused tokens, disabled accounts and rate limits to stable safe errors.
10. **Tests.** Unit: password/session policies and token-family behavior. Integration: uniqueness, token consumption, refresh rotation/revocation and atomic reset. E2E: register → verify → login → refresh → logout, password-reset and session-list/revoke; reset is part of Identity MVP.
11. **Edge cases / failures.** Concurrent refresh, reuse of consumed token, replayed verification/reset token, email collision by case, cookie/CORS/CSRF deployment mismatch, email provider unavailable, suspended user, lost refresh cookie.
12. **Dependencies / parallelism.** After Foundation and DB session-model reconciliation. Frontend auth forms and backend identity can proceed in parallel after endpoints/cookie behavior are agreed; migrations/security policy remain one owner. Organization role model depends on Identity's user/session contract.
13. **Effort / risks.** 3–5 days for MVP core; approved password recovery adds effort. High risk because session validation fails closed and rate limits are process-local until shared storage is required before scaling.
14. **Definition of Done.** Registration and sign-in work end-to-end; persisted session security rules are enforced; critical identity integration/E2E tests pass; no route relies on frontend-only authorization; production admin access cannot bypass the established MFA requirement.

## Slice 2 — Organization verification and scoped access (MVP journey B)

1. **User story and objective.** As a platform administrator, I can verify an organization and explicitly approve its nominated first manager; as that manager, I receive organization-admin capabilities only after both approvals.
2. **Scope / exclusions.** Organization applications, manual review, explicit separate organization and first-manager decisions, basic departments, initial active `ORG_ADMIN` membership, and minimum scoped authorization for MVP. Do not create a self-service invite/member workflow before its rules are decided; no automated verification.
3. **Acceptance criteria.** Application submission creates no active organization or membership; both decisions have administrator/reviewer and timestamp; either rejection/needs-information path cannot grant a role; only both approvals atomically create/activate organization and first manager membership; no duplicate org is created; unauthorized orgs cannot use restricted capabilities.
4. **Frontend tasks.** Applicant organization form/status; platform-admin review queue/detail and distinct organization/manager decisions; clear needs-information/reject outcomes; initial manager sees access only after approval.
5. **Backend tasks.** Organization application and review use cases; transaction for combined approval, org activation and membership creation; scoped membership/role checks; basic department CRUD/read needed by MVP report assignment; audit approved verification decisions.
6. **Database and migrations.** Organizations, applications, departments and memberships with constraints/indexes as `db.md` specifies. Verify decision columns can represent independent approval/rejection/needs-information, reviewers and timestamps, and an approved org requires both approved decisions. Create no speculative membership invitation tables.
7. **API contracts / endpoints.** System Design does not define organization route names. Before implementation, define application submission/status, admin review/decision, organization/departments and membership reads/commands with DTOs and status/error codes. Preserve transaction boundary and direct-resource/error conventions.
8. **Authentication / authorization.** Applicant is authenticated and can read only their application. Only platform admins can decide verification. New `ORG_ADMIN` is active only after the two explicit admin approvals. Membership-scoped actions verify active membership, org identity and required role server-side under the approved least-privilege matrix in System Design; still test cross-organization, cross-department and multi-role scope boundaries.
9. **Validation / errors.** Validate organization type and required contact/details; do not invent exact evidence requirements before approval. Reject duplicate or already-decided operations consistently. Failed transaction must leave no half-approved org or manager membership.
10. **Tests.** Unit: decision eligibility and authorization policies. Integration: atomic dual approval, uniqueness/FKs and rollback. E2E: apply → platform admin approves org and initial manager → manager accesses allowed org capability; negative tests for one approval only and non-admin decision.
11. **Edge cases / failures.** Applicant differs from nominated manager; manager account inactive/unverified; concurrent review; one decision approved while second rejected; retry after transaction failure; duplicate applications; reviewer loses admin role.
12. **Dependencies / parallelism.** After Identity; blocks activity authoring and org-scoped report authorization. Applicant/review UI and backend use cases may be parallel after a route/state contract; migration and authorization matrix need one coordinated owner. Independent copy/accessibility review can parallelize.
13. **Effort / risks.** 3–5 days. High risk: evidence criteria, what first-manager “approval” verifies, and later membership process remain open; the access matrix is not finalized.
14. **Definition of Done.** Organization and first-manager decisions are independently recorded and atomically enforced; no application-submission privilege escalation; scoped access tests pass; later-member management remains explicitly unavailable until specified.

## Slice 3 — Civic report intake, review and tracking (MVP journey A)

1. **User story and objective.** As a citizen, I can submit and track a community report; as an authorized platform administrator or assigned department staff member, I can review it, assign it and record progress.
2. **Scope / exclusions.** MVP community report submission/list/detail, admin review and department/staff assignment, the six MVP states, status and assignment history. Public projection always omits identity/contact details. Private access controls, user-selectable anonymity behavior, university reports, comments, support, media and map integration are later slices; persist visibility and anonymity independently as specified. No claims of actual government response without recorded events.
3. **Acceptance criteria.** Valid report persists with owner/category/context; initial status/history is atomic; citizen sees own report and current status/history; public listing/detail exposes only public reports and never reporter ID, name, email, phone or contact fields; admin can review and assign; assigned staff can update only authorized reports; each change has actor/time/note history; resolution requires note; reassignment closes old and records new assignment atomically; UI presents recorded state and chronological events truthfully.
4. **Frontend tasks.** Accessible report form, public list/detail, own-report tracking, admin review/assignment view and department queue/update flow; loading/empty/error/success states; validate against real content and review widths. Use supplied Fixious logo/tokens; do not claim page validation before screen audit.
5. **Backend tasks.** Reports module; DTOs; category lookup; privacy-safe list/detail projections; ownership and staff scope checks; permitted MVP state transition policy; assignment and status commands; transaction/audit seam where in MVP release scope.
6. **Database and migrations.** Categories, civic reports, report assignments and report status history; indexes and constraints from `db.md`. Use extensible string/check strategy rather than PostgreSQL enum. `visibility` and `is_anonymous` remain separate. Confirm status-history initial actor semantics and report assignment entity behavior before migration.
7. **API contracts / endpoints.** System Design names `/api/v1/reports` and example detail `/api/v1/reports/:id`; methods and DTOs for create/list/detail/status/assignment must be specified in feature contract. Explicit per-role projection, pagination, filter/sort fields, status codes and transition/assignment errors required before coding.
8. **Authentication / authorization.** Create requires authenticated citizen; own report reads are owner-scoped. Public reads return PUBLIC reports only and never identity/contact fields. Review/assign requires platform-admin permission; update requires assigned department scope and permitted action. A valid JWT alone never grants access. Final role/scope/transition matrix is a blocking decision.
9. **Validation / errors.** Validate title/description/category/scope and coordinate bounds if coordinates accepted; preserve entered data on recoverable UI errors. Reject invalid transitions, unauthorized reads/writes, inactive category, unknown department/staff, and missing resolution note with stable errors. Do not leak whether restricted records exist.
10. **Tests.** Unit: MVP transition and projection rules. Integration: report + initial history atomicity, assignment replacement/history, constraints/index assumptions. API/E2E: citizen submit/track; admin assign; staff update; public privacy non-leak; role/ownership denial. Test resolution-note requirement.
11. **Edge cases / failures.** Report saved while optional downstream service fails; concurrent reassignment/status update; duplicate request/retry; staff deactivated after assignment; public/private mismatch; anonymous flag false still public identity hidden; no history/unknown optional fields; invalid category/dept.
12. **Dependencies / parallelism.** After Foundation and Identity; scoped work depends on Organizations/RBAC. Civic form/list frontend can proceed alongside backend after DTO/projection contract; admin/staff workflow depends on the access matrix and department model. Keep report and assignment migrations together under one owner.
13. **Effort / risks.** 4–6 days. High privacy and authorization risk; timeline plus history and assignment must not diverge; repository currently has no app UI/API/data layer.
14. **Definition of Done.** Citizen-to-admin-to-staff report journey completes; public privacy and status/assignment history integration tests pass; UI accurately reflects persisted data and accessibility baseline; no private report feature is implied as complete.

## Slice 4 — Activities and capacity-safe applications (MVP journey B)

1. **User story and objective.** As an authorized representative of a verified organization, I can publish an activity; as a citizen, I can request a place and see an organization's decision.
2. **Scope / exclusions.** MVP create/publish and discover activities; submit, approve or reject applications; capacity consumed only on approval, in a PostgreSQL transaction. Pending is a request, not reservation. Editing/cancellation, withdrawal, capacity edits, attendance and reminders remain later. Blood donation is listing/coordination only, with no medical eligibility decision.
3. **Acceptance criteria.** Only approved authorized organization representatives can publish; only published/in-period activities accept applications; duplicate active application is rejected by DB constraint; pending does not consume capacity; approval atomically locks/checks/counts/approves; concurrent approvals cannot overfill; full capacity returns conflict and leaves application pending; approval/rejection outcome visible to applicant; only approved registration represents participation confirmation, not attendance.
4. **Frontend tasks.** Organization activity create/publish form; public activity discovery/detail; citizen apply action/status; representative application queue and approve/reject flow with capacity-conflict handling; clear pending/approved/rejected language and accessible states.
5. **Backend tasks.** Activities module; permission-gated create/publish/list/detail; application submission and decision use cases; transaction-scoped TypeORM manager and activity-row lock; conflict mapping; no external calls inside locked transaction.
6. **Database and migrations.** Activity and registration tables; approved-status occupancy rule; partial unique active-application index; required indexes and FK/check constraints. Use same activity-row locking convention for any capacity-affecting change; later capacity changes are not in MVP.
7. **API contracts / endpoints.** System Design gives `/api/v1/activities/:activityId/applications` as example only. Define create/publish/discover/detail, application submit/list and approve/reject routes and DTOs in feature API contract; specify capacity conflict and duplicate-active-application errors.
8. **Authentication / authorization.** Public discovery only returns published eligible activities. Creation/publishing and application review require active org membership plus approved scoped role; application submission requires authenticated citizen; applicant can read own decision, org staff can read only their org applications. Exact organization role matrix is pending.
9. **Validation / errors.** Validate times, deadline <= start, nonnegative target/extra capacity, allowed category, and application period. Translate uniqueness and capacity conflicts to stable business errors. Ensure rollback leaves pending app and capacity unchanged on failed approval.
10. **Tests.** Unit: capacity formula and registration transitions. Integration: row-lock concurrent approvals, full capacity no mutation, unique active application, approved withdrawal/rejection capacity effect (for later implementation). E2E: publish → discover → apply → approve/reject → applicant sees result.
11. **Edge cases / failures.** Two administrators approve the last place simultaneously; activity closes while approval requested; duplicate submit; inactive organization; changed application state; transaction retry; zero capacity; malformed date/time zones.
12. **Dependencies / parallelism.** After Identity and approved organization/admin membership. Public activity UI and backend may parallelize after API contract; the capacity transaction, migration and integration tests must be developed as one coordinated thread. Organization verification gates publishing.
13. **Effort / risks.** 4–6 days. Highest domain risk is concurrency correctness and whether DB locking semantics are correctly exercised by integration tests. Do not replace PostgreSQL atomic approval with client-side count/check.
14. **Definition of Done.** Full activity request/decision journey works end-to-end; concurrent integration tests show capacity cannot be exceeded; pending apps never consume seats; approval never silently converts to waitlist/reservation.

## Slice 5 — MVP dashboards and release integration

1. **User story and objective.** As a citizen, organization representative, department staff member or platform administrator, I can reach the records and actions relevant to my role and demonstrate both MVP journeys.
2. **Scope / exclusions.** Basic dashboards required by MVP and integration/release of slices 0–4. Show persisted records and permitted actions only. Advanced analytics, notifications, advanced filters and invented metrics are excluded.
3. **Acceptance criteria.** Citizen sees own reports and activity applications; organization manager sees authorized activities/applications; department staff sees assigned reports; platform admin can reach organization review and report assignment. Counts/summary values reflect persisted data; no placeholder/fabricated operational data; both PRD journeys are demonstrable from a clean environment.
4. **Frontend tasks.** Role-aware navigation and simple dashboards using validated top navigation/sidebar only where complexity supports it; ensure empty/loading/error states and responsive/accessibility checks at DESIGN.md review widths.
5. **Backend tasks.** Minimal role-scoped dashboard read models/endpoints only where existing list endpoints cannot support screens clearly; avoid a separate analytics subsystem.
6. **Database and migrations.** No new tables expected. Add only query-driven indexes after measured query need and spec reconciliation.
7. **API contracts / endpoints.** Prefer existing feature collections; if dashboard endpoints are needed, document exact role projection and pagination/summary semantics before implementation. No unspecified metrics.
8. **Authentication / authorization.** Each dashboard query is server-scoped to the authenticated user's ownership/memberships/assigned department or platform role.
9. **Validation / errors.** Handle no memberships/no reports/no activities and partial data; failed subqueries do not display fabricated zeros as meaningful counts without defined semantics.
10. **Tests.** Unit: role-to-dashboard view selection. Integration/API: query scoping and counts from fixtures. E2E: role-specific dashboard reachable after each journey and no cross-role data.
11. **Edge cases / failures.** User has multiple roles, no org membership, membership suspended, no records, partial backend failure, stale data after a decision.
12. **Dependencies / parallelism.** After slices 1–4 contracts are stable; each role dashboard can be developed alongside a corresponding feature only if that feature's response contract is stable. Cross-role navigation should be integrated by one owner.
13. **Effort / risks.** 2–4 days. Risk: dashboards becoming a premature analytics feature or surfacing data outside the authorization matrix.
14. **Definition of Done.** Both MVP journeys pass end-to-end in a clean local setup; dashboard information is real and correctly scoped; release/deployment steps and required env are documented.

## Slice 6 — Private reports, anonymity controls and university context (Later)

1. **User story and objective.** As a reporter, I can choose report access and responder identity display independently; as a university affiliate, I can submit a university-context report under its approved access rules.
2. **Scope / exclusions.** Private access, anonymous identity masking from responsible non-admin staff, university context and approved affiliation verification. Does not change the invariant that public API never exposes identity/contact information. University verification/evidence/access decisions are pending. No map or media work.
3. **Acceptance criteria.** Public/private controls do not imply one another; anonymous and private do not expose identity to unauthorized staff/public; platform-admin operational access follows approved rules; university report requires verified affiliation and correct university scope; public projections remain identity-free.
4. **Frontend tasks.** Independent visibility and anonymity controls with accessible explanation; private access messaging; affiliation flow and university context only after decision; avoid promising confidentiality beyond defined role access.
5. **Backend tasks.** Resource policy checks on every report read; privacy-safe projection per requester/role; affiliation verification integration; tests at API and object-access boundaries.
6. **Database and migrations.** Existing report fields support visibility/anonymity and organization context; affiliation evidence/membership schema may need a spec update after policy decision. Do not assume email-domain verification automatically grants affiliation.
7. **API contracts / endpoints.** Extend report create/update/read DTOs only as needed; define affiliation verification API once process is approved. Existing report routes follow `/api/v1` conventions.
8. **Authentication / authorization.** Owner, platform admin and authorized responsible staff rules enforced server-side; anonymous reporter identity hidden from responsible staff; private routes deny by default.
9. **Validation / errors.** Validate scope/organization consistency and affiliation; avoid differentiating unauthorized record existence. Public responses must never serialize user/contact fields.
10. **Tests.** Unit policy matrix; integration/API access matrix; E2E public/private and anonymous/non-anonymous combinations including direct API and media paths when media exists.
11. **Edge cases / failures.** User affiliation revoked; reassignment changes responsible staff; org suspended; anonymous report later reassigned; report switches visibility; admin access audited.
12. **Dependencies / parallelism.** Later than Civic Reports; blocked by exact university verification/scope and final RBAC matrix. UI copy can be drafted independently after those policy decisions, but implementation cannot.
13. **Effort / risks.** 3–5 days. High privacy risk and requirements still open.
14. **Definition of Done.** Access matrix and privacy tests pass across all read paths; data projection and UI controls reflect separate approved semantics; university affiliation grants no unintended privilege.

## Slice 7 — Report discussion and support (Later)

1. **User story and objective.** As a user, I can comment on an eligible report or support it once, subject to that report's access policy.
2. **Scope / exclusions.** Comments, one active support per user/report, and required moderation capability. No private chat or reactions beyond support.
3. **Acceptance criteria.** Comments only on eligible accessible reports; private comments follow parent access; support only on public reports and unique per user; moderation actions are authorized and recorded as required.
4. **Frontend tasks.** Report discussion/support UI with moderation and empty/error states; do not expose commenter identity where report access policy forbids it.
5. **Backend tasks.** Comment/support use cases, resource policy checks, moderation actions.
6. **Database and migrations.** `report_comments`, `report_supports`, unique `(report_id,user_id)` and indexes per `db.md`.
7. **API contracts / endpoints.** Define comment collection/create and support/un-support commands under report resources; exact routes and comment visibility DTO must be documented before coding.
8. **Authentication / authorization.** Authenticated users only; access follows report visibility; owner/admin moderation follows approved policy.
9. **Validation / errors.** Validate comment content bounds after specification; prevent duplicate support; safe unauthorized/not-found errors; preserve content on recoverable failure.
10. **Tests.** Unit moderation eligibility; integration uniqueness; E2E comment/support, duplicate support and private report denial.
11. **Edge cases / failures.** Report becomes private, author loses access, concurrent support requests, moderation race, deleted/suspended account.
12. **Dependencies / parallelism.** Requires reports and private access policy. UI work can parallelize with backend after route and moderation contract.
13. **Effort / risks.** 2–3 days. Moderation permissions/content policy is not fully detailed in PRD.
14. **Definition of Done.** Comment/support rules are enforced in API and DB; no access bypass; moderation actions and failure states are covered.

## Slice 8 — Media, location and advanced discovery (Later)

1. **User story and objective.** As a reporter, organizer or browser, I can attach/view permitted images, use text or coordinate locations, and find records with approved filters.
2. **Scope / exclusions.** Report images with private originals and public watermarked derivatives, optional coordinate/map integration, expanded search/filter/sort/pagination. Exact provider, upload limits and precision are pending. No heatmaps or broad geospatial analytics.
3. **Acceptance criteria.** Metadata is in PostgreSQL and bytes outside it; public derivatives are unavailable until processed; original files are private; sensitive EXIF is removed from public derivative; report remains saved if processing fails; text location remains possible; private coordinates are not exposed to unauthorized users; filters are truthful and paginated.
4. **Frontend tasks.** Upload progress/retry, image states, text-location alternative, map only after provider decision, filter/sort controls and responsive layouts.
5. **Backend tasks.** Storage port/adapter, MIME+signature+size validation, authorized media delivery, async derivative processing, search query use cases and pagination.
6. **Database and migrations.** `report_media` and media status fields; coordinate fields already in report/activity specs. Add query/index strategy only for selected provider/query patterns; no speculative geospatial extension.
7. **API contracts / endpoints.** Define upload initiation/completion/retry/access and filter parameters plus coordinate precision policy before coding; no routes are specified currently.
8. **Authentication / authorization.** Upload requires report owner/authorized actor; originals and private coordinates require report-level access; signed URLs if selected must be short lived and scoped.
9. **Validation / errors.** Validate file signature/type/size and coordinate ranges; reject unauthorized access without key disclosure; processing failure leaves report intact and gives retry state.
10. **Tests.** Unit media validation/projection; integration metadata and processing transitions; E2E upload failure/retry, public derivative gating, private access and location text fallback.
11. **Edge cases / failures.** Storage outage, duplicate upload, spoofed MIME, oversized file, EXIF location leak, derivative failure, stale signed URL, precise coordinates on private reports.
12. **Dependencies / parallelism.** After Reports; blocked by storage provider/limits, map provider/precision. Media pipeline and search can be separate workstreams after common media/status and query contracts, but migration ownership remains coordinated.
13. **Effort / risks.** 4–7 days. External providers and privacy/security review are the main risks.
14. **Definition of Done.** Provider failure does not corrupt reports; media access and coordinate privacy tests pass; text location works without maps; actual screen layouts are reviewed before design validation is claimed.

## Slice 9 — Activity lifecycle, withdrawal, capacity changes and attendance (Later)

1. **User story and objective.** As an authorized organizer, I can update/cancel an activity, manage approved participants and record attendance; as a participant, I can withdraw when allowed.
2. **Scope / exclusions.** Activity edit/cancel, registration withdrawal, capacity changes guarded against current approved count, and attendance for approved participants. Exact attendance/check-in workflow remains pending. No waitlist/holds.
3. **Acceptance criteria.** Only allowed roles can edit/cancel; capacity cannot be reduced below approved registrations; every capacity-affecting operation follows the same activity lock; attendance only for approved registrations; attendance is not inferred from approval; withdrawal semantics preserve history as specified.
4. **Frontend tasks.** Organizer edit/cancel and participant/attendance screens; explain capacity conflict and application versus attendance distinctly.
5. **Backend tasks.** Lifecycle commands and lock discipline for capacity changes, rejection/withdrawal; attendance use cases after rules finalized.
6. **Database and migrations.** Existing activity/registration fields support most behavior; verify history/reapplication representation before implementation. Avoid adding separate attendance tables unless the approved workflow needs them.
7. **API contracts / endpoints.** Define PATCH/cancel and registration withdraw/attendance commands, authorization, conflict behavior and idempotency; routes not specified.
8. **Authentication / authorization.** Active authorized org role for management; participant may withdraw own application under approved conditions; attendance recorder is scoped org representative.
9. **Validation / errors.** Validate dates/status transitions and capacity floor; reject attendance for non-approved registrations; return conflict without partial update.
10. **Tests.** Unit state policies; integration lock/capacity and transaction rollback; E2E edit, cancellation, withdrawal and attendance when decision approved.
11. **Edge cases / failures.** Concurrent approvals with capacity reduction, cancellation during approval, reapplication after withdrawal, attendance correction, event end/start boundary.
12. **Dependencies / parallelism.** After Activities; exact attendance/check-in decision must precede implementation. UI/BE can parallelize after API policy; all capacity-affecting DB work shares one owner.
13. **Effort / risks.** 3–5 days. Capacity races and underspecified attendance/reapplication semantics are risks.
14. **Definition of Done.** No concurrency path exceeds capacity; attendance is explicit and limited to approved users; no waitlist/hold behavior is added.

## Slice 10 — Notifications, audit and outbox processing (Later)

1. **User story and objective.** As a user or operator, I receive reliable event notifications and can trace consequential administrative/security actions.
2. **Scope / exclusions.** In-app/email events listed in the PRD, retryable email delivery, audit records and PostgreSQL outbox/worker where required. Email provider and deployment provider are pending. No broker/Redis without measured need.
3. **Acceptance criteria.** Business write and outbox event commit together; provider failure does not undo it; worker is idempotent and bounded-retry; audit records safe actor/action/entity/time context; secrets and unnecessary personal data are not logged.
4. **Frontend tasks.** In-app notification list/read state if included in the selected later scope; user-visible delivery state only where defined; no fabricated notification content.
5. **Backend tasks.** Notification module, email adapter, outbox claim/retry worker, event contracts and audit hooks on consequential operations.
6. **Database and migrations.** `notifications`, `notification_deliveries`, `audit_logs`, `outbox_events` and required indexes per `db.md`; write events atomically with business transitions; idempotency and retry status.
7. **API contracts / endpoints.** Define notification list/read operations and operational readiness/worker behavior; event payload contracts are internal but versioned/documented. Routes unspecified.
8. **Authentication / authorization.** Users read only own notifications; audit access restricted to platform/admin roles; worker credentials/permissions least privilege.
9. **Validation / errors.** Validate event payload versions and recipient eligibility; sanitize provider errors; stable delivery failure state; never expose private report content via email without a defined policy.
10. **Tests.** Unit event mapping/retry policy; integration outbox atomicity and idempotent processing; E2E business success under mail failure; authorization for notification/audit reads.
11. **Edge cases / failures.** Duplicate delivery, crash after send before marking sent, provider throttling, poison event, private report notification leak, outbox backlog.
12. **Dependencies / parallelism.** After domain event boundaries and schema are stable; provider choice blocks production email but a local mail sink can support development. Audit can begin with feature-specific events under shared event contract; worker and delivery adapter are independent only after event schema is fixed.
13. **Effort / risks.** 4–7 days. External provider choice, privacy-safe email content and operational retry visibility are risks.
14. **Definition of Done.** Business operations survive delivery failures; events process idempotently with retry evidence; audit access/data are safe; no external call is made inside a DB transaction.

## Slice 11 — AI classification integration (separate AI project)

1. **User story and objective.** As an authorized reviewer, I can inspect advisory category/department/severity suggestions while retaining the final decision.
2. **Scope / exclusions.** Full-stack MVP only needs a stable boundary and report independence from AI availability; model training/evaluation is a separate approximately one-month project. No generic API-key-only substitute, autonomous actions or image AI in the first model stage.
3. **Acceptance criteria.** Report saves when AI is unavailable; suggestions are labeled advisory; human review/correction is recorded; model version and result are stored; low confidence/failure does not invent a classification.
4. **Frontend tasks.** Reviewer-only suggestion presentation only after AI contract is approved; separate suggestion from persisted category/assignment.
5. **Backend tasks.** Define adapter/request-result contract with AI project; enqueue asynchronously; handle fallback/retries and human confirmation.
6. **Database and migrations.** `report_classifications` is separate from confirmed report fields; migrations only when AI integration scope is approved.
7. **API contracts / endpoints.** AI service request/result contract and reviewer action routes are pending separate design; do not block core report API.
8. **Authentication / authorization.** Only authorized staff/admin can view or confirm suggestions; model cannot perform privileged actions.
9. **Validation / errors.** Validate response shape/confidence; handle timeout/unavailable/model version mismatch safely.
10. **Tests.** Unit adapter/fallback; integration persistence and retry; E2E report submission unaffected by AI and human review only.
11. **Edge cases / failures.** AI timeout, malformed result, duplicate callback, model rollout, low confidence, human correction.
12. **Dependencies / parallelism.** Separate project after core reporting contract; no feature slice waits on model delivery. Contract research can proceed separately, but must not introduce endpoints or tables before approval.
13. **Effort / risks.** Separate ~1 month per PRD; risk/effort for full-stack boundary only is small but the model itself is not estimated here.
14. **Definition of Done.** Core workflow is independent of AI; AI output remains advisory and auditable; any model project has its own approved evaluation plan and scope.

## Parallel work that is safe

- After Slice 0's API, environment and error contracts are stable: Identity frontend forms and backend use cases can proceed in parallel; one owner retains schema/session decisions and integration.
- After Identity and the organization/RBAC contract: organization applicant/admin UI and backend review logic can proceed in parallel; dual-approval migration/transaction remains coordinated.
- After report DTO/projection and role-policy contracts: report form/list UI and backend report use cases can proceed in parallel; privacy projection and assignment/history transaction should not be split across competing implementations.
- After activity API and state contract: activity UI and backend can proceed in parallel; the capacity lock, migration and concurrency integration tests are one coordinated workstream.
- Design/accessibility review of implemented screens can run in parallel with backend work once screens exist. It must report actual observations and cannot label a proposal visually validated.
- Later independent slices (comment/support, media, notifications) may be planned in parallel after reports' privacy/access contract is stable; migrations and common error/event conventions still need a single integration owner.

Do not parallelize Foundation schema setup against feature migrations, define multiple competing RBAC matrices, or split one PostgreSQL capacity transaction across independent owners.

## Implementation blockers and open questions

### Conflicts or specification gaps to reconcile

1. **Identity persistence reconciliation (completed):** `SYSTEM_DESIGN.md` establishes persistent refresh sessions; `docs/db.md` defines `user_sessions`, rotated `refresh_tokens`, and `password_reset_tokens`; PRD §10 no longer lists refresh persistence as open.
2. **Database document validation:** Identity persistence now matches across `docs/db.md` and System Design. The broader schema remains subject to ERD validation before product migrations; this is not a blocker for Foundation, which adds no product tables.
3. **API contracts:** System Design defines conventions and proposes Identity routes, but does not provide request/response DTOs, per-route authorization, error codes, pagination names as final, or routes for organization/report/activity workflows. Feature API contracts must be approved before frontend/backend parallel work.
4. **Design validation:** the baseline is approved but page-level type/spacing/navigation/layout are explicitly unvalidated. Validate implemented screens under DESIGN.md's required widths and accessibility gates; icon library, dark mode and Urdu/RTL remain deferred.

### Missing requirements / decisions

- Authorization matrix is approved in `SYSTEM_DESIGN.md` §16.1. Enforce it in use cases/shared policy and test cross-organization, cross-department, and multi-role scope behavior as those features are implemented.
- Define organization evidence criteria and how/what evidence is retained; keep separate explicit admin approval for initial manager.
- Define how later organization members are admitted and authorized; do not create self-service membership behavior yet.
- Define university affiliation evidence, verification and access scope before university reporting.
- Define report transition permissions, rejection-note behavior, and any reopen/withdraw limits when those later states are scheduled. MVP states are approved, but the exact transition graph is not.
- Production email provider remains unselected; local SMTP capture is approved for development. Production hosting/proxy must preserve the trusted public origin and be browser-tested before release.
- Approved initial cookie/CSRF and rate-limit policies are in System Design. Initial API deployment is one process; shared limit storage is mandatory before scaling to replicas.
- Production MFA implementation remains to be selected; platform-admin MFA is required before production.
- Choose file storage provider/upload limits and map provider/location precision only when those later slices are scheduled.
- Define attendance/check-in and reapplication semantics before activity lifecycle work.
- Define data retention/account deletion policy before accepting real production data.
- Define exact AI service contract separately; do not let it block core reporting.
- **Item 5 remains pending.** Its meaning and requirements are intentionally not inferred here.

### Database design questions

- Review the aligned Identity session/refresh/password-reset schema in `db.md` against migrations before implementation; detailed columns and active-token uniqueness are now present.
- Define how institutional affiliation is represented and linked to a university before implementing university report access.
- Confirm how `organization_applications` represents separate organization decision versus initial-manager decision, including `NEEDS_INFORMATION` and whether/when an organization record is created; retain atomic dual approval.
- Confirm initial report status-history row's `changed_by` and note semantics and ensure every MVP transition has actor/time.
- Confirm the category seed set and whether initial category management is admin UI or seeded-only for MVP; configurable categories are required, but delivery timing is not explicit.
- Review `report_assignments` department/organization relationship enforcement and the staff membership relationship (currently no direct FK/column ties an assignee to a department membership).
- Confirm whether retention/deletion rules require `RESTRICT`, anonymization, or another approved approach before production records exist.
- Ensure TypeORM can express partial unique indexes and PostgreSQL row locking as specified; use explicit SQL where clearer, without changing the ORM decision.

### Repository readiness issues

- Current frontend is the stock Vite counter/demo, not Fixious screens; CSS has purple tokens and automatic dark mode, both conflict with the approved visual baseline until replaced during implementation.
- Foundation configures the `/api/v1` API, PostgreSQL migrations, DTO validation, request IDs and structured errors. Identity and domain APIs remain unimplemented.
- React Router, TanStack Query, React Hook Form and Zod are System Design decisions but are not currently installed. Backend has no TypeORM, PostgreSQL driver, config, validation or auth dependencies. Add only during the relevant feature/foundation work, retaining approved choices.
- Root scripts/workspace orchestration remain limited; contributor setup instructions and local PostgreSQL/Compose configuration are present from Foundation. Confirm the documented clean-clone path during release regression.
- Existing frontend manifest uses JSX and only React dependencies; design requirements are not implemented. Existing backend has only scaffold unit/E2E tests and no feature coverage.
- The current workspace contains the accepted Foundation and Module 1 public site; Identity remains the next unimplemented product module.

## Recommended first implementation slice

**Foundation is accepted; Module 1 (Public website and navigation) is the first visible product delivery and is implemented. Module 2 (Identity and sessions) is the next implementation slice.** The seven-module ordering above retains both approved PRD journeys. Identity can begin against the accepted Foundation and reconciled schema; do not pull organization membership workflows into Identity.

### Identity acceptance criteria

- A citizen can register one account with a normalized unique email and compliant Argon2id password hash.
- A single-use email verification token is issued/stored hashed, expires per the approved baseline, and cannot be reused.
- A verified active user can log in and receives a short-lived access token held in frontend memory plus a rotated, persisted refresh session in an HttpOnly cookie.
- Refresh rotation handles concurrent requests and detects reuse without rolling back family revocation.
- Logout revokes the current session; logout-all revokes all of that user's sessions; session list/revoke is owner-scoped.
- `GET /api/v1/auth/me` returns only the authenticated user's safe identity projection.
- Suspended/unverified account behavior, rate-limited auth errors, CORS/cookie/CSRF behavior and structured API errors are enforced as decided.
- Unit, PostgreSQL integration and API/E2E tests cover verification/token replay, normalized-email uniqueness, refresh rotation/reuse, logout, ownership and denial cases.
- Platform admin roles cannot be self-assigned; MFA is required before production admin use.

Identity follows Module 1. Approved requirements and conditions are recorded in `docs/engineering/foundation-identity-readiness.md`; Foundation and Module 1 contain no Identity endpoints or account workflows.

## Item 5

**Pending.** No requirement, title or acceptance criterion is inferred.
