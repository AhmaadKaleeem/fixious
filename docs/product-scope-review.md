# Fixious approved MVP scope

**Status:** Approved summary. `docs/PRD.md` is the product requirements authority.

## Seven-day MVP

Deliver both complete PRD journeys:

1. **Civic reporting:** account registration and email verification; submit a text-based report; platform admin review and assignment; authorized staff status updates; citizen tracking with status and assignment information/history.
2. **Volunteer activity:** organization application; platform-admin verification and explicit approval of the nominated first manager; authorized activity creation and discovery; citizen application; organization decision; citizen sees the recorded outcome.

Include backend authorization, basic organization/department/membership records, real-data basic dashboards, validation and recoverable errors, deployment, and focused end-to-end verification. The launch is an English responsive web application for Islamabad and Rawalpindi.

### Approved behavior and boundaries

- Visibility and anonymity are separate controls. Public responses never expose personal identity or contact information, even when a report is not anonymous. The MVP supports public-discovery reports; private report access and user-selectable anonymity are later scope.
- MVP report states are `SUBMITTED`, `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED`, and `REJECTED`. Preserve status history and assignment information/history from the MVP. Add later states without constraining the model to a database enum.
- Organization application submission grants no role. A platform administrator explicitly approves both the organization and its nominated initial manager; only then is the first manager's active organization-admin membership created.
- An activity application is a request, not a reservation. Pending applications do not consume capacity. Approval atomically checks and consumes a place in PostgreSQL; if the activity is full, the application remains pending and the approval attempt returns a capacity conflict.
- Maps, coordinates, images, comments/support, university-specific reports, reopening/withdrawal, attendance, notification infrastructure, analytics, audit/outbox, and AI integration remain later scope as detailed in PRD ?7.2.
- AI model training/evaluation is a separate approximately one-month project, not an MVP deliverable.

## Decisions that remain for implementation

The approved product behavior is reflected in PRD, SYSTEM_DESIGN.md, and db.md. Remaining details such as exact role/scope matrices, organization evidence criteria, additional membership onboarding, email/provider selection, and deployment settings should be resolved when the affected feature requires them. Do not reopen approved scope or architecture without an implementation problem.
