# Fixious delivery scope review

**Status:** Proposed reconciliation for approval. The PRD remains the product source of truth; this sheet does not change its requirements.

The PRD already defines a seven-day MVP and a fifteen-day delivery. This sheet makes the boundary explicit for implementation planning and identifies decisions that still block affected work.

## Recommended seven-day MVP

Deliver these two end-to-end journeys:

1. **Civic report:** account sign-up/sign-in with email verification; submit a text-based report with title, description, category and location; persist it; let a platform reviewer inspect and assign it; let authorized department staff update its status; let the citizen see the current status and recorded MVP status events.
2. **Volunteer activity:** platform administrator manually reviews an organization application; an approved organization's authorized representative creates an activity; citizens discover it and submit an application; the representative approves or rejects it; the citizen sees that recorded decision.

Include backend authorization, basic organization/department/membership records, basic data-backed dashboards, validation and recoverable errors, deployment, and focused end-to-end verification. Keep the MVP to the initial Islamabad/Rawalpindi geography and English web experience.

### Proposed MVP boundaries

- Reports are public-discovery reports. Public API responses must never expose email, phone, account identifiers, or other contact details. Whether a reporter's display name is shown remains an approval decision; safest default is to hide it.
- Use text location. Coordinates and maps are later work.
- Do not include private reports, anonymous-report controls, university-specific reporting, report images, comments/support, reopening/withdrawal, complex status or reassignment history, or advanced filters in the seven-day MVP.
- The MVP status path is `SUBMITTED → UNDER_REVIEW → ASSIGNED → IN_PROGRESS → RESOLVED`, with `REJECTED` as an authorized terminal outcome. This is a proposed subset of PRD states, not an approved permissions matrix.
- An activity application is a request to participate. The organization may approve or reject it. Approval records a decision; it does not claim attendance. Capacity limits, waitlists, withdrawal and attendance remain outside the MVP.
- Use simple role dashboards backed by real records. Do not add analytics claims or demo metrics.

## Days 8–15: remaining committed full-stack scope

Per PRD §7.2, add public/private visibility and anonymity controls; comments and support; reopening and withdrawal; full assignment/status histories; image upload and watermarked public derivatives; coordinates/maps; advanced filtering; activity editing/cancellation, capacity, withdrawal and attendance; in-app/email notifications; basic analytics; audit records; outbox/background processing; AI integration boundary/fallback; security/concurrency checks; responsive polish, documentation and final deployment.

AI model training/evaluation is a separate approximately one-month project. It is not required for the seven-day MVP or implied as model delivery in the fifteen-day build.

## Decisions blocking affected implementation

| Decision | Recommended default to approve or revise | Needed before |
|---|---|---|
| Report identity in public results | Hide reporter identity in all public projections, including display name; show only report content/location/status approved for public access. | Public report listing/API |
| MVP report transitions and permissions | Use the subset above; platform admin reviews/assigns/rejects, assigned department staff updates progress/resolution; no reopen/withdraw in MVP. | Report workflow and authorization |
| Organization verification | Manual platform-admin review with recorded decision and reason. Define acceptable evidence and how it is collected before exposing a “verified” marker. | Organization approval and activity publishing |
| Initial organization membership | Application contact becomes the first organization manager only after approval; that manager can invite additional members with scoped roles. | Organization/activity permissions |
| Role and scope matrix | At minimum: citizen, platform admin, organization manager, department staff; define resource and organization boundaries before protected endpoints. | Any protected report, organization or activity action |
| Participation language | “Apply” creates a pending application; approval means accepted to participate, not attendance or a guaranteed reserved place. | Activity UI/API |
| Auth sessions | System design proposes short-lived access token in memory and rotating refresh token in an HttpOnly cookie. Confirm lifetime/CSRF/deployment details before auth implementation. | Authentication implementation |
| Email delivery | Choose an email path before deployed verification/password recovery. For local development, a captured mail sink can avoid selecting a production vendor. | Deployable account verification |
| University affiliation, provider selection, retention/deletion and attendance workflow | Defer detailed decision until the corresponding post-MVP work is scheduled; do not invent a provider or policy in MVP. | Relevant later feature |

No provider, evidence-retention rule, permission matrix, or token lifetime is approved by this proposal. Product owners should approve the defaults or replace them before implementation of the affected area.
