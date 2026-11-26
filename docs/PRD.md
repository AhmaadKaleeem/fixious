# Product Requirements Document (PRD)
## Community Problem Reporting & Civic Engagement Platform

> **Status:** Draft, saved from the supplied PRD on 2026-11-27. The requirements below are retained as provided and have not been approved or reconciled with the existing design documents. In particular, `DESIGN.md` describes product scope as locked while this PRD is still in requirements definition. Resolve that difference before treating either document as final.

**Project type:** University Full-Stack Development Project
**Initial coverage:** Islamabad and Rawalpindi, Pakistan
**Development timeline:** 15 days
**MVP milestone:** Day 7
**Full project milestone:** Day 15
**Project status:** Requirements definition

---

## 1. Product Overview

The platform connects citizens, universities, NGOs, and government organizations through a centralized digital system.

It has two primary purposes:

1. **Civic Problem Reporting:** Citizens report community problems, submit supporting information, and track their progress through the responsible organization.
2. **Community Engagement:** NGOs and other eligible organizations publish community activities, recruit volunteers, and manage registrations.

Universities and government departments can also use the platform to receive and manage reports relevant to their responsibilities.

The initial deployment will focus on Islamabad and Rawalpindi, with an architecture that can support additional cities in the future.

## 2. Problems We Are Solving

### 2.1 Civic reporting problems

- Citizens often do not know which department is responsible for an issue.
- Reporting channels are fragmented.
- Citizens lack visibility into the progress of submitted complaints.
- Organizations lack a centralized way to manage and prioritize reports.
- There is limited public visibility into recurring community problems and their resolution.

### 2.2 Community engagement problems

- Citizens struggle to discover genuine volunteering opportunities.
- NGOs lack a centralized way to publish activities and manage registrations.
- Volunteer coordination often happens through disconnected communication channels.
- Organizations have limited tools to track participation and activity outcomes.

## 3. Target Users and Roles

One person must be able to use a single account with multiple roles. We must not create separate accounts for the same person simply because they participate in different parts of the platform.

### 3.1 Citizen

- Register and log in.
- Submit civic reports.
- Track submitted reports.
- Discover public reports.
- Support and comment on public reports.
- Choose anonymity for public reports.
- Register for volunteer activities.
- Manage their activity registrations.

### 3.2 Organization Member

A user can belong to one or more organizations.

Examples:
- NGO representative.
- University department staff.
- Government department staff.
- Organization administrator.

Their permissions depend on their organization membership and assigned role.

### 3.3 Organization Administrator

- Manage organization profile and members.
- Manage internal departments or units.
- Publish and manage activities if the organization is eligible.
- Manage relevant reports and operational workflows.

### 3.4 Platform Administrator

- Manage users and permissions.
- Review and verify organizations.
- Manage departments and organization structures.
- Review and assign civic reports.
- Moderate inappropriate content.
- Monitor platform activity.
- Access administrative analytics.

## 4. Organization Model

The platform will use a shared organization model rather than building completely separate systems for NGOs, universities, and government departments.

An organization has a type:

- NGO
- University
- Government

Organizations can have internal departments or units.

Examples:

**Air University**
- Administration
- IT Department
- Maintenance
- Transport

**NGO**
- Volunteer Coordination
- Operations
- Community Programs

**Government Organization**
- Relevant operational departments and units.

Each organization can have members with different permissions.

Not every organization type needs identical functionality. For example, NGO representatives can publish volunteer activities, while university departments primarily manage university-related reports.

## 5. Functional Requirements

### 5.1 Authentication and access management

- Registration and login.
- Secure password hashing.
- JWT-based authentication.
- Role-based authorization.
- Organization memberships.
- Protected frontend routes.
- Backend authorization guards.
- Password recovery.
- One user can have multiple roles and organization memberships.

### 5.2 University verification

Students must verify their institutional educational email before submitting university-specific reports.

Requirements:
- Institutional email verification.
- University association for verified users.
- University-specific reporting permissions.
- University departments can manage reports within their responsibilities.

Public community reporting remains available to ordinary registered citizens.

### 5.3 Civic problem reporting

A citizen can create a report containing:

- Title.
- Description.
- Category.
- Issue location.
- Report context or scope.
- Supporting images.
- Submission timestamp.
- Visibility preference.

Potential categories include:
- Roads and infrastructure.
- Water and sanitation.
- Waste management.
- Streetlights.
- Traffic and public safety.
- Education and university facilities.
- Healthcare and community welfare.
- Other community issues.

A report must distinguish between:

- **Category:** What is the problem?
- **Context:** Where or within what organization does it occur?

For example, a broken classroom facility is still a civic report, but its context is a university and its responsible organization may be the university maintenance department.

### 5.4 Report visibility and privacy

Citizens can select public or private visibility.

**Public reports:**
- Visible to the public.
- Can receive comments.
- Can receive support/upvotes.
- Display report progress.
- Reporting citizen chooses whether to display their platform name or remain anonymous.

**Private reports:**
- Visible to the reporter.
- Visible to platform administrators.
- Visible to authorized staff of the responsible organization.

Personal information such as email addresses and phone numbers must never appear on public report pages.

Private report access must be enforced by backend authorization, not merely by hiding frontend components.

### 5.5 Report assignment

The assignment process:

1. AI suggests the appropriate category and responsible department.
2. If AI is unavailable or cannot provide a reliable suggestion, category-based routing is used.
3. The administrator reviews and confirms the assignment.
4. The responsible department receives the report.

AI suggestions must not independently authorize final department assignment.

The system should record assignment history, including who made or changed an assignment.

### 5.6 Report lifecycle

Proposed statuses:

1. Submitted
2. Under Review
3. Assigned
4. In Progress
5. Resolved
6. Rejected
7. Reopened
8. Withdrawn

A citizen may withdraw their own report. A withdrawal note is optional.

An administrator or authorized staff member resolving a report must provide a resolution note. Resolution images or other evidence are optional.

The system must preserve status history and relevant actions.

### 5.7 Public report interaction

- Comment on public reports.
- Support/upvote public reports.
- View report progress.
- View permitted resolution details.
- Reopen reports where appropriate.

Users must not be able to manipulate another person's report or bypass report permissions.

### 5.8 NGO and organization registration

Organizations can enter the platform through two routes:

1. An organization submits an application.
2. A platform administrator creates an organization profile on its behalf.

In both cases, verification is required before operational features are enabled.

The platform administrator can approve or reject applications.

### 5.9 Volunteer activities

Eligible organizations, particularly NGOs, can publish community activities.

Examples:
- Blood donation campaigns.
- Cleanliness drives.
- Tree plantation.
- Food distribution.
- Educational volunteering.
- Disaster relief.
- Community welfare activities.

Activity information includes:

- Title.
- Description.
- Category.
- Date and time.
- Location.
- Volunteer capacity.
- Registration deadline.
- Organization details.

Citizens can:
- Browse activities.
- View activity details.
- Register.
- Withdraw registrations where permitted.
- View registration status.

NGOs can:
- Approve or reject registrations.
- View participants.
- Manage activity details.
- Cancel or update activities.
- Record attendance and participation outcomes.

Registration capacity and duplicate registrations must be enforced on the backend and database level.

### 5.10 Department dashboards

Department staff need a dashboard that allows them to:

- View assigned reports.
- Review descriptions and images.
- View issue locations.
- Update report statuses.
- Assign reports to authorized staff.
- Record progress notes.
- Record resolution notes.
- Attach optional resolution evidence.
- Filter reports by category, priority, status, and date.

The dashboard must only expose reports the staff member is authorized to access.

### 5.11 Notifications

Initial notification channels:

- In-app notifications.
- Email notifications.

Relevant events include:
- Report submission.
- Report assignment.
- Status changes.
- Comments and relevant report interactions.
- Volunteer registration decisions.
- Activity changes or cancellations.
- Upcoming activity reminders.

Read/unread notification state should be supported.

Real-time updates and browser push notifications are additional enhancements, not prerequisites for the first MVP unless explicitly required by the final assessment.

### 5.12 Search and discovery

The platform should support:

- Search for reports.
- Filter reports by category, status, location, and date.
- Discover public reports.
- Search and filter volunteer activities.
- Pagination.
- Sorting.

### 5.13 Analytics and reporting

Administrative and organization dashboards should display meaningful database-backed metrics.

Examples:
- Total reports.
- Pending and resolved reports.
- Reports by category.
- Reports by organization or department.
- Average resolution time.
- High-priority reports.
- Total volunteer activities.
- Activity registrations.
- Participation statistics.

Analytics must use actual stored data rather than hardcoded demonstration figures.

### 5.14 Informational chatbot

A small informational chatbot will help users understand:

- What the platform does.
- How to submit a report.
- How report privacy works.
- How to register an organization.
- How to publish an activity.
- How to join volunteer activities.
- What report statuses mean.

It is an informational assistant, not a general-purpose chatbot. It will not initially perform transactions or access private report data.

### 5.15 File and image handling

- Support image uploads for reports.
- Validate file type and size.
- Store original images privately.
- Generate a watermarked public derivative where applicable.
- Do not expose private original files through public URLs.
- Avoid exposing sensitive image metadata where possible.

The watermark text should use the final platform identity once confirmed.

---

## 6. Privacy, Security, and Reliability

The platform must implement:

- Password hashing.
- JWT authentication.
- Backend role and permission checks.
- Input validation.
- Protected routes and endpoints.
- Organization membership checks.
- Private report access control.
- Secure file validation.
- Audit/activity records.
- Consistent error responses.
- Database constraints.
- Transactional handling where multiple related records must change together.

Important edge cases:

- A user cannot register twice for the same activity.
- Two users cannot consume the final activity seat simultaneously.
- Unauthorized staff cannot view another department's private reports.
- A public report must not expose private account information.
- An organization cannot publish activities before verification.
- An administrator's report closure requires a resolution note.
- A citizen's withdrawal does not count as an organizational resolution.
- AI failure must not prevent report submission or administrative routing.

---

## 7. Seven-Day MVP Scope

**Goal:** Deliver a working, demonstrable product with both civic reporting and volunteer engagement.

The MVP is not a collection of disconnected screens. It must support complete end-to-end user journeys.

### MVP Journey A: Civic reporting

1. Citizen registers and logs in.
2. Citizen submits a report with basic information and optional image.
3. Report is stored in PostgreSQL.
4. The platform applies a basic category-based assignment suggestion.
5. Administrator reviews and assigns the report.
6. Department staff views the assigned report.
7. Staff updates the report status.
8. Citizen views the updated status.

### MVP Journey B: Volunteer engagement

1. Organization is created and verified by an administrator.
2. Authorized NGO representative logs in.
3. NGO publishes a volunteer activity.
4. Citizen discovers the activity.
5. Citizen registers.
6. NGO representative views and approves or rejects the registration.

### MVP Journey C: Administration

1. Administrator logs in.
2. Administrator manages users and organizations.
3. Administrator verifies organizations.
4. Administrator reviews and assigns reports.
5. Administrator can view basic platform statistics.

### Day-by-day MVP plan

| Day | Deliverable |
|---|---|
| Day 1 | Finalize core screens, database model, project structure, API contracts and development setup |
| Day 2 | Authentication, JWT, user roles, organization memberships and protected routes |
| Day 3 | Civic report creation, database persistence, report listing and details |
| Day 4 | Admin review, department assignment, department dashboard and status updates |
| Day 5 | Organization verification, NGO activity creation and activity discovery |
| Day 6 | Volunteer registration and approval, basic notifications and frontend integration |
| Day 7 | End-to-end testing, authorization checks, bug fixing, deployment and MVP demonstration |

### MVP exclusions

The following should not block the Day 7 milestone:

- AI model training.
- Advanced AI classification.
- Advanced analytics.
- Complex real-time updates.
- Browser push notifications.
- Informational chatbot.
- Advanced map visualization.
- Advanced moderation.
- Complex reporting exports.
- Encrypted chat.
- Blockchain.

The MVP can use category-based assignment as a working fallback while keeping a clean integration boundary for the separate AI project.

---

## 8. Fifteen-Day Full Project Scope

**Goal:** Expand the working MVP into a complete, polished university project with meaningful advanced features.

The first seven days establish the core platform. The next eight days improve completeness, security, user experience, and demonstration quality.

### Days 8–9: Complete civic reporting

- Public and private visibility.
- Anonymous public reporting option.
- Comments and support/upvotes.
- Report reopening and withdrawal.
- Assignment history.
- Resolution notes and optional evidence.
- Search, filtering, pagination, and sorting.
- Image validation and watermarked public derivatives.

### Days 10–11: Organization and volunteer management

- Organization applications.
- Administrator-created organizations.
- Organization verification workflow.
- Internal department/unit management.
- Organization membership management.
- Activity editing, cancellation, and updates.
- Registration withdrawal.
- Capacity enforcement.
- Participant management.
- Attendance and participation records.

### Days 12–13: Advanced platform features

- In-app notification centre.
- Email notifications.
- Notification preferences.
- Activity reminders.
- Dashboard analytics and charts.
- Department performance statistics.
- Audit logs.
- Informational chatbot.
- Location and map integration, subject to final provider selection.

### Day 14: Security and integration

- Review every role and permission.
- Test public/private report access.
- Test organization boundaries.
- Test concurrent activity registrations.
- Test invalid and oversized uploads.
- Test AI integration boundary and fallback behavior.
- Test notification failures.
- Test database transactions and error handling.

### Day 15: Final quality and delivery

- End-to-end testing.
- Fix critical and high-priority bugs.
- Responsive UI improvements.
- Improve loading, empty, and error states.
- Verify deployment.
- Prepare sample demonstration data.
- Prepare API documentation.
- Prepare architecture and project documentation.
- Rehearse complete demonstration journeys.

---

## 9. Technology Constraints

These technologies are fixed by the university's technical requirements.

### Frontend

- React.js.
- React Hooks.
- Context API or Redux.
- React Router.
- Component-based architecture.
- Controlled forms.
- Client-side validation.
- Responsive layouts.
- Dashboard charts.
- REST API integration.

### Backend

- NestJS.
- Modular architecture.
- Controllers.
- Services.
- Dependency injection.
- DTOs.
- ValidationPipe.
- Middleware.
- Guards.
- REST APIs.
- Centralized error handling.

### Database

- PostgreSQL.
- TypeORM.
- Relational data model.
- At least six meaningful entities.
- Proper primary and foreign keys.
- Constraints and relationships.
- Normalization.
- Complex queries.
- Transactions where appropriate.

### Security

- JWT authentication.
- Secure password hashing.
- Role-based authorization.
- Protected frontend routes.
- Backend guards.
- Input validation.
- Audit/activity records.

### Advanced feature requirements

The project should demonstrate at least four to five advanced features from the university's list. Our planned implementation includes:

1. File/image upload.
2. Email and in-app notifications.
3. Search and advanced filtering.
4. Pagination and sorting.
5. Charts and analytics.
6. Geolocation/maps.
7. External API integration.
8. Background processing where justified.
9. Activity/audit logs.

---

## 10. AI Project Integration Boundary

The AI component is a separate but related project with an estimated development period of approximately one month.

The full-stack project must be designed so that AI functionality can be integrated without rewriting the reporting workflow.

Potential AI responsibilities:
- Report category classification.
- Suggested responsible department.
- Severity or priority recommendation.
- Confidence score.
- Explanation of the suggestion.

The full-stack application remains responsible for:
- Saving reports.
- Validating input.
- Applying permissions.
- Handling AI failure.
- Applying fallback routing.
- Allowing administrator review and confirmation.

The AI model and its training approach will be specified in a separate AI project document.

For the full-stack milestone, the integration interface and category-based fallback must work even if the trained model is not yet ready.

---

## 11. Data Model: Initial Entity Candidates

The following is an initial domain model, not the final database schema.

| Entity | Purpose |
|---|---|
| User | Individual account |
| Role | Platform-level role definitions |
| UserRole | Multiple roles per user |
| Organization | NGO, university, or government body |
| OrganizationMembership | User's role within an organization |
| Department | Internal organization unit |
| CivicReport | Reported community problem |
| ReportImage | Report image metadata and storage references |
| ReportAssignment | Assignment and reassignment history |
| ReportStatusHistory | Report lifecycle history |
| ReportComment | Comments on reports |
| ReportSupport | User support/upvotes |
| Activity | Published volunteer activity |
| ActivityRegistration | Volunteer registration and decision |
| Notification | In-app notification records |
| AuditLog | Important administrative and operational actions |

Additional entities may be introduced for verification, categories, email preferences, or attendance if justified during database design.

We should not create entities merely to increase the entity count. Every entity must represent a meaningful domain concept.

---

## 12. Important Product Rules

1. One person has one account and can hold multiple roles.
2. University-specific reporting requires institutional email verification.
3. Public and private reports follow separate access rules.
4. Public report anonymity is the citizen's choice.
5. AI suggests; an administrator confirms report assignment.
6. Category-based routing is the fallback when AI is unavailable.
7. Organizations must be verified before operational access.
8. NGO representatives manage their own activities and registrations.
9. Department staff only access authorized reports.
10. Administrative resolution requires a note.
11. Resolution evidence is optional.
12. Citizen withdrawal is different from organizational resolution.
13. Activity capacity must be enforced by the backend.
14. Public pages must never expose private account information.
15. Analytics must reflect actual stored records.
16. AI failure must not break the core reporting workflow.

---

## 13. Out of Scope for the Initial Release

The following are deliberately excluded from the 15-day target unless time and project requirements justify them:

- Encrypted private chat.
- Blockchain.
- Native Android or iOS applications.
- Microservices.
- Complex distributed infrastructure.
- Advanced AI agents.
- Automated government-system integrations.
- Advanced city-wide predictive analytics.
- Complex map-based heatmaps.

These may be future extensions, not reasons to compromise the core platform.

---

## 14. Success Criteria

### Day 7: MVP acceptance

- A citizen can register and submit a report.
- An administrator can review and assign it.
- Department staff can update its status.
- A citizen can track the report.
- An administrator can verify an organization.
- An NGO representative can publish an activity.
- A citizen can register for an activity.
- An NGO representative can manage the registration.
- Core authorization rules work.

### Day 15: Full project acceptance

Everything in the MVP must continue working, with these additional capabilities:

- Public/private report controls.
- Citizen-controlled anonymity.
- Public comments and support.
- Report reopening and withdrawal.
- Assignment and status histories.
- Resolution notes and optional evidence.
- Organization and department management.
- Complete volunteer registration management.
- Search, filtering, pagination, and sorting.
- Notifications and email.
- Meaningful analytics.
- File upload and privacy-aware image handling.
- Informational chatbot.
- Responsive frontend.
- Tested permissions and error handling.
- Deployment and project documentation.

---

## 15. Working Principles and Development Strategy

The project should be developed around complete user journeys, not isolated features.

Engineering principles:

- Keep the architecture understandable.
- Avoid unnecessary abstractions and overengineering.
- Keep business rules in appropriate backend services.
- Use database constraints for important invariants.
- Separate external integrations from core business logic.
- Validate data at API boundaries.
- Enforce authorization on the backend.
- Handle failures explicitly.
- Use meaningful names and maintainable code.
- Test important workflows and edge cases.
- Do not add features simply to make the project look impressive.

The 7-day MVP is the first delivery milestone, not a separate throwaway implementation. Its architecture and code should form the foundation of the 15-day full project.

---

## 16. Decisions Still Requiring Technical Design

The following are intentionally not finalized in this PRD:

- Exact database relationships and cardinalities.
- Detailed permission matrix.
- Exact report priority rules.
- Exact department-routing rules.
- Map/geolocation provider.
- File storage provider.
- Email delivery provider.
- Notification delivery architecture.
- AI service interface and model deployment.
- Frontend state management choice.
- Deployment infrastructure.
- Exact UI design system and component library.

These decisions should be made during system design, based on requirements, constraints, reliability, and implementation time.

**Next phase:** Review and freeze this PRD, then design the domain model, permission boundaries, API contracts, and system architecture before implementation begins.
