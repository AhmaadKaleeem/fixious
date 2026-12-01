# PRD.md
# Fixious: Civic Reporting & Community Engagement Platform

**Version:** 1.0  
**Status:** Consolidated requirements specification  
**Product:** Fixious  
**Initial geography:** Islamabad and Rawalpindi, Pakistan  
**Platform:** Responsive web application  
**Full-stack delivery:** 15 days  
**MVP target:** 7 days  
**Separate AI project:** Approximately one month

---

## 1. Product overview

Fixious connects citizens, organizations and responsible departments through two core workflows:

1. **Civic reporting:** Citizens report community problems, follow their progress and communicate through report discussions.
2. **Community engagement:** Verified organizations publish volunteer activities and citizens apply to participate.

The platform supports NGOs, universities and government organizations. It provides a shared system for reporting, organizational accountability and community participation.

Fixious must not imply that a report has been accepted, assigned, verified or resolved unless the underlying system records that event.

## 2. Product objectives

- Make community problem reporting straightforward.
- Allow citizens to track report progress and responsible organizations.
- Give authorized departments a workspace to review and manage assigned reports.
- Allow verified organizations to publish and manage volunteer activities.
- Let citizens discover activities and apply to participate.
- Provide administrators with organization verification, moderation and platform oversight.
- Integrate a separately developed AI classification and prioritization component.
- Maintain secure access, traceable changes and reliable notifications.

## 3. Users and organizations

### Intended audience and usability

Fixious is for ordinary people with a wide range of education, literacy and digital experience. This includes residents reporting issues, volunteers exploring activities, and field workers updating reports. Use familiar words, short instructions and clear next steps so people can complete essential tasks without specialist knowledge. Do not assume that users are highly educated or experienced with digital services.

### 3.1 User types

**Citizen**
- Create and manage civic reports.
- Browse public reports.
- Comment and support public reports.
- Track their own reports.
- Browse volunteer activities.
- Apply to activities and track application decisions.

**NGO representative/member**
- Manage an organization's profile and membership where authorized.
- Create and manage volunteer activities.
- Review applications.
- Approve or reject applicants.
- Manage participants and attendance.

**University student**
- Use a verified institutional affiliation.
- Submit university-specific reports.
- Follow university report progress.
- Participate in public community activities.

**Department staff**
- Access reports assigned to their authorized department.
- Review report details and media.
- Update progress and status.
- Add notes and optional resolution evidence.

**Organization administrator**
- Manage organization information, departments and memberships within their permissions.
- Manage authorized organization activities.

**Platform administrator**
- Manage users and platform roles.
- Review organization applications.
- Verify or reject organizations.
- Review and route civic reports.
- Confirm AI suggestions.
- Manage categories and platform-level settings.
- Access platform analytics and audit information.

A single user account may have multiple roles and organization memberships. Do not create duplicate accounts for the same person.

### 3.2 Organization types

- NGO
- University
- Government

An organization may contain multiple departments or units.

Examples:
- University: Administration, Maintenance, Transport, IT.
- Government organization: relevant municipal or public-service departments.

Organization capabilities depend on type and verified permissions. Do not assume every organization can publish volunteer activities.

---

## 4. Functional requirements

### FR-01: Authentication and accounts

- Users can register and sign in.
- Passwords must be securely hashed.
- Authentication uses JWT.
- Protected backend endpoints enforce authorization.
- Users can maintain one account with multiple memberships.
- Account status must be enforced.
- Email verification must be supported.
- University affiliation requires institutional email verification or an approved equivalent process.

### FR-02: Organization registration and verification

- Organizations can apply to join the platform.
- Platform administrators can review applications.
- Administrators can approve, reject or request additional information.
- Every application nominates the user who will be its first organization manager.
- A platform administrator must explicitly approve both the organization and its nominated first manager as part of the verification decision.
- The first manager receives an active organization-admin membership only after both approvals are recorded; application submission alone grants no organization role.
- Approved organizations receive an operational organization record.
- Organizations can contain departments and members.
- Organization-specific roles are enforced through memberships.
- Only verified organizations can use restricted organization capabilities.

### FR-03: Civic report creation

Citizens can submit a report containing:
- Title.
- Description.
- Category.
- Location.
- Optional geographic coordinates.
- Optional images.
- Report context: public community or university.
- Visibility: public or private.
- Anonymity preference, stored separately from visibility.

Visibility controls who may access the report. Anonymity controls whether the reporter's identity is displayed to authorized non-administrator responders. Neither setting changes the public API rule that personal identity and contact information are never public.

The platform supports community problems such as:
- Roads and infrastructure.
- Garbage and sanitation.
- Water and electricity.
- Streetlights.
- Traffic and public safety.
- Education and university facilities.
- Healthcare and community welfare.
- Environmental problems.

The category list must be configurable.

### FR-04: Report visibility and privacy

- Public reports can be discovered by other users.
- Private reports are restricted to the reporter, platform administrators and authorized responsible staff.
- Visibility determines who can access report content; anonymity independently determines whether the reporter's identity is visible to authorized non-administrator responders.
- Public report responses never expose the reporter's personal identity or contact information, whether the report is anonymous or not.
- Anonymous reports hide the reporter's identity from responsible staff and public users. Platform administrators may access identity when required for moderation or operations.
- Personal contact details are never exposed through public APIs.
- University reports are associated with the relevant university context.
- University report access follows university membership and authorization rules.

### FR-05: Report lifecycle and tracking

Supported report statuses:

`SUBMITTED → UNDER_REVIEW → ASSIGNED → IN_PROGRESS → RESOLVED`

Additional states:
- `REJECTED`
- `REOPENED`
- `WITHDRAWN`

The MVP supports `SUBMITTED`, `UNDER_REVIEW`, `ASSIGNED`, `IN_PROGRESS`, `RESOLVED` and `REJECTED`. `REOPENED` and `WITHDRAWN` are later states. The state representation must remain extensible; do not constrain it to a database enum that requires destructive schema changes to add a future state.

Requirements:
- Citizens can view their report's current status.
- Report details expose a chronological status history.
- Every status transition is recorded from the MVP, including actor, timestamp and optional note.
- Authorized staff can update assigned reports.
- Resolution requires a note.
- Resolution evidence images are optional.
- Citizens can withdraw their own reports under permitted conditions.
- Reopening follows authorized transition rules.
- Every status change records its actor, timestamp and optional note.
- Assignment information and assignment history are preserved from the MVP, including the active assignment and prior assignments when reassigned.

### FR-06: Report review and assignment

- Platform administrators can review submitted reports.
- Administrators can confirm the category and responsible department.
- AI suggestions are advisory, not authoritative.
- Reports can be assigned to a responsible department.
- Reports can be assigned to an individual staff member.
- Reassignment preserves previous assignment history.
- Department staff can only access reports within their authorized responsibilities.

### FR-07: Report discussion and support

- Users can comment on eligible public reports.
- Users can support/upvote public reports.
- A user can support a report only once at a time.
- Private report discussions follow private report access rules.
- Report owners and authorized administrators retain appropriate moderation capabilities.

### FR-08: Image upload and processing

- Citizens can attach images to reports.
- Images are stored outside the relational database.
- The database stores file metadata and storage references.
- Original images remain private.
- Public images use watermarked derivatives.
- Image processing can happen asynchronously.
- Failed image processing must not corrupt an already saved report.
- Users can retry failed media uploads or processing where supported.

### FR-09: Organization activities

Verified organizations with appropriate permissions can:
- Create activities.
- Edit activities.
- Publish activities.
- Cancel activities.
- View applications.
- Approve or reject applicants.
- Manage participants.
- Record attendance and activity outcomes.

Activity information includes:
- Title and description.
- Category.
- Date and time.
- Location and optional coordinates.
- Registration deadline.
- Target volunteer count.
- Additional volunteer allowance.

Activity categories include blood donation, environmental work, community assistance, education and other community initiatives.

Blood donation camps are listings and coordination activities only. Fixious does not determine medical eligibility or provide medical clearance.

### FR-10: Volunteer registration

- Citizens can browse published activities.
- Citizens can submit an application immediately.
- NGO/organization representatives approve or reject applications.
- Applications are not automatically confirmed.
- Citizens can see their application status.
- Citizens can withdraw where permitted.
- Authorized organizations can manage attendance.

Registration statuses:

`PENDING`, `APPROVED`, `REJECTED`, `WITHDRAWN`.

Capacity rules:
- Maximum = target volunteers + additional allowance.
- Pending applications do not consume capacity; only approved applications occupy a place.
- Rejecting or withdrawing an approved application releases its place; rejecting or withdrawing a pending application does not change occupied capacity.
- Approving an application atomically checks and consumes an available place in PostgreSQL. If capacity is full, the approval fails without changing the pending application.
- Application and approval state changes are transactionally enforced.
- Duplicate active applications are prevented at database level.

No temporary multi-minute capacity holds are required.

### FR-11: Notifications

Initial channels:
- In-app notifications.
- Email notifications.

Relevant events:
- Report submission.
- Report assignment.
- Report status change.
- Report comment.
- Organization application decision.
- Volunteer application decision.
- Activity changes or cancellation.
- Upcoming activity reminders.

Notification delivery failures must not invalidate the underlying business operation. Email delivery must support retries.

### FR-12: Dashboards and analytics

**Citizen dashboard**
- Own reports.
- Report status and history.
- Volunteer applications.
- Relevant notifications.

**Organization dashboard**
- Organization details.
- Activities.
- Applications and participants.
- Attendance and activity management.

**Department dashboard**
- Assigned reports.
- Report details and images.
- Status and progress updates.
- Filters and search.
- Assignment information.

**Platform administration dashboard**
- Users and organizations.
- Organization verification.
- Report review and assignment.
- Activity and report oversight.
- Basic platform metrics.

Analytics must use actual persisted data. Do not fabricate statistics.

### FR-13: Search and filtering

Support relevant search, filters, sorting and pagination for:
- Public reports.
- User reports.
- Department reports.
- Activities.
- Organization records.
- Volunteer applications.

Filters should include appropriate combinations of category, status, organization, department, date and location.

### FR-14: Geolocation and maps

- Reports and activities can store geographic coordinates.
- Location can be entered or selected by the user.
- Map views can display relevant reports and activities.
- Private report coordinates must not be exposed to unauthorized users.
- Geographic queries should be designed around actual product requirements, not speculative geospatial infrastructure.

### FR-15: AI classification and prioritization

AI is a separate but integrated project, with approximately one month allocated.

The full-stack platform must provide a stable integration boundary.

AI capabilities:
- Suggest report category.
- Suggest responsible department.
- Estimate severity.
- Estimate urgency/priority.
- Return confidence and an explanation where supported.

AI requirements:
- Build and evaluate an owned trained model, not merely a generic API-key integration.
- Initial approach is text-first.
- Use public datasets and self-annotated data where appropriate.
- Image-based AI can be a later extension.
- Use available free compute or permitted local GPU resources.
- Record model version and classification results.
- Provide fallback behavior if the model is unavailable.
- Allow authorized human review and correction.
- AI must not automatically perform privileged administrative actions.

The full-stack application must save a report even if AI is unavailable. Classification can run asynchronously.

### FR-16: Audit and operational reliability

- Record important administrative and security-sensitive actions.
- Preserve report status and assignment histories.
- Use database transactions for related business writes.
- Use an outbox pattern where reliable asynchronous event processing is required.
- Keep external provider calls outside database transactions.
- Handle failures without losing core business records.

---

## 5. Non-functional requirements

### Security
- JWT authentication.
- Password hashing.
- Backend-enforced RBAC.
- DTO validation and server-side validation.
- Protected routes and endpoints.
- Private report access controls.
- Secure file access.
- No sensitive personal data in public responses.
- Audit sensitive administrative operations.

### Reliability
- Core report submission must not depend on email or AI availability.
- Registration capacity must remain correct under concurrent requests.
- Database transactions must protect multi-write operations.
- Asynchronous jobs must support retries and failure tracking.

### Performance
- Paginate potentially large lists.
- Index frequently filtered and joined fields.
- Avoid unnecessary database queries.
- Keep transactions short.
- Optimize only after measuring actual bottlenecks.

### Usability and accessibility
- Desktop-first responsive web application.
- English initially.
- Architecture should not prevent future Urdu and RTL support.
- Clear report status and history.
- Clear application and registration states.
- Usable forms, validation and error messages.

### Maintainability
- Modular monolith.
- Feature-oriented modules.
- Layered internal responsibilities.
- Explicit module contracts.
- TypeORM migrations.
- Automated tests for critical business rules.

---

## 6. Technology constraints

These are project requirements, not open technology choices.

| Area | Technology |
|---|---|
| Frontend | React |
| Backend | NestJS |
| Language | TypeScript |
| Database | PostgreSQL |
| ORM | TypeORM |
| Authentication | JWT |
| API | REST |
| Backend validation | DTOs and ValidationPipe |
| Authorization | Guards and role/membership checks |
| AI | Separately developed trained model with backend integration |

Use the required stack. Do not replace it with an unrelated framework.

---

## 7. Delivery scope

### 7.1 Seven-day MVP

The MVP must demonstrate complete end-to-end journeys, not disconnected screens.

**Journey A: Civic reporting**
1. Citizen registers and signs in.
2. Citizen submits a report.
3. Report is persisted and visible to authorized reviewers.
4. Administrator reviews and assigns it.
5. Department staff updates its status.
6. Citizen tracks the result.

**Journey B: Volunteer activity**
1. A platform administrator verifies an organization and explicitly approves its nominated first manager.
2. Authorized organization representative creates an activity.
3. Citizen discovers the activity.
4. Citizen submits an application.
5. Organization representative approves or rejects it.
6. Citizen sees the decision.

**MVP platform capabilities**
- Authentication and RBAC.
- Users and organization memberships.
- Organization verification.
- Explicit first-manager approval during organization verification.
- Basic department structure.
- Report creation and listing.
- Report assignment and status updates.
- Report status history and preserved assignment information.
- Public report projections exclude reporter identity and contact information. The data model keeps visibility and anonymity as separate controls; private-report access and anonymity controls are later scope.
- Activity creation and discovery.
- Registration and approval.
- Activity capacity enforced when applications are approved; pending applications do not reserve places.
- Basic dashboards.
- Essential validation and error handling.
- End-to-end tests and deployment.

### 7.2 Complete 15-day full-stack scope

Days 8–15 extend the MVP with:

- Private report access and user-selectable anonymity, kept as separate controls. Public responses continue to hide personal identity and contact information.
- University-specific report context and access rules.
- Report comments and support.
- Report reopening and withdrawal.
- Image upload and watermarked public derivatives.
- Geographic coordinates and map integration.
- Advanced report and activity filters.
- Activity editing and cancellation.
- Registration withdrawal, editing published capacity, and attendance.
- Attendance management.
- In-app and email notifications.
- Basic analytics.
- Audit records.
- Outbox and background processing.
- AI classification integration boundary and fallback.
- Security and concurrency testing.
- Responsive polish, documentation and final deployment.

The AI model training and evaluation project has a separate approximately one-month timeline. The 15-day full-stack deadline does not mean the complete AI research project must be finished within those same 15 days.

---

## 8. Explicit exclusions and deferrals

Not part of the current 15-day delivery unless formally approved:

- Microservices.
- Blockchain.
- Encrypted private chat.
- Native Android/iOS applications.
- Advanced autonomous AI agents.
- Predictive civic analytics.
- Advanced duplicate-report detection.
- Complex recommendation systems.
- Full live integration with government internal systems.
- Multi-city operational rollout beyond the initial geography.
- Advanced heatmaps and geospatial analytics.
- Medical eligibility decisions for blood donation.
- Complex waitlists and temporary reservation holds.

The architecture may remain extensible, but these features must not expand the current implementation scope.

---

## 9. Acceptance criteria

The project is complete when:

### Reporting
- A citizen can submit and track a report.
- A report is stored with valid ownership and category.
- Authorized administrators can review and assign reports.
- Department staff can update assigned reports.
- Status history is accurate.
- Public and private visibility rules work.
- Anonymous public reports do not expose reporter identity.

### Organizations
- An organization can apply.
- An administrator can verify or reject it.
- The platform administrator explicitly approves the nominated first manager as part of organization verification.
- Verified organization members have only their authorized capabilities.
- Users can belong to multiple organizations.

### Volunteering
- An authorized organization can publish an activity.
- Citizens can apply.
- Organization representatives can approve or reject applications.
- Pending applications do not consume capacity. Approval atomically checks and consumes capacity in PostgreSQL, and capacity cannot be exceeded under concurrent approvals.
- Attendance can be recorded for approved participants.

### Platform
- RBAC is enforced on the backend.
- Notifications are generated for important events.
- Search, filters and pagination work.
- Dashboard metrics reflect actual database records.
- Audit history exists for important actions.
- Core workflows survive AI or email provider failures.
- Critical integration and security tests pass.
- The deployed application and documentation are usable for demonstration.

---

## 10. Open decisions and change control

The following details require final implementation-level confirmation:

- Exact university email/domain verification process.
- Exact report transition permissions and reopening time limits.
- How additional organization members are added after the first manager is approved.
- Exact location/map provider.
- File storage provider and upload limits.
- Email provider.
- Exact AI model API contract and deployment method.
- Data retention and account deletion policy.
- Whether a separate attendance/check-in workflow is needed beyond registration attendance fields.

Do not silently guess these details. Record decisions before implementing affected behavior.

Refresh-token persistence is not an open product decision: `SYSTEM_DESIGN.md` establishes persisted, rotating refresh sessions. The schema is specified in `docs/db.md`.

### Change-control rules

- This PRD is the product requirements source of truth.
- `db.md` must implement these requirements and PostgreSQL integrity rules.
- `SYSTEM_DESIGN.md` owns the architecture and API design needed to implement these requirements.
- `DESIGN.md` governs visual and interaction design.
- The database, API and design documents must remain consistent with PRD behavior; the interface must reflect supported API/domain behavior without redefining it.
- A change to product scope must update the PRD first.
- A change to data structure must update `db.md` and include a migration.
- Do not expand the 15-day scope without an explicit priority trade-off.

**Current status:** Approved product and delivery source of truth. The approved MVP decisions are incorporated above; details still listed in §10 remain open until they affect implementation.
