# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Citizens in Islamabad and Rawalpindi use Fixious to report local problems, follow recorded progress, discover volunteer activities, and apply to participate. The platform also serves authorized NGO and university representatives, department staff, organization administrators, and platform administrators who manage reports, organizations, activities, and applications. One person may hold multiple roles and organization memberships.

## Product Purpose

Fixious connects citizens, organizations, and responsible departments through civic-reporting and community-participation workflows. It provides a place to submit community reports and see their recorded history, while verified organizations can publish volunteer activities for citizens to discover and apply to join.

## Positioning

The product combines transparent, recorded report progress with organization-managed community activities and volunteer applications. It is not an official government case-management system unless an agency adopts and integrates it; Fixious must not imply a report reached or was resolved by a public authority without recorded evidence.

## Operating Context

The initial geography is Islamabad and Rawalpindi, Pakistan. People use a responsive web application in English. Future Urdu and right-to-left support is a consideration, not a current launch commitment.

## Capabilities and Constraints

- Civic reporting includes public-community and university report contexts, public/private visibility, optional anonymity, report discussion/support, and recorded report histories.
- Verified organizations can publish volunteer activities. Participation application, approval, and confirmed registration are distinct states.
- Administrators oversee organization verification and report routing; authorized staff act only within their recorded roles and assignments.
- AI classification is a separate integration. Its suggestions remain advisory, and report submission must still work when AI is unavailable.
- Providers for maps, file storage, and email, along with several role, retention, token, and workflow details, remain open in `docs/PRD.md`; consult the local system-design specification if present.
- The current frontend and backend are starter scaffolds; these capabilities are requirements, not implemented features.

## Brand Commitments

The name Fixious, supplied logo artwork, exact color tokens, and official-but-warm voice are documented in `DESIGN.md`. Preserve the supplied artwork and keep proposed typography and layout choices unapproved until reviewed.

## Evidence on Hand

The repository includes Fixious logo, symbol, wordmark, app-icon, PWA-icon, and favicon assets in `assets/`. It does not contain verified civic outcome data, customer stories, or impact metrics; do not fabricate them.

## Product Principles

- Report states and histories reflect recorded events.
- Private and anonymous reports protect personal information.
- Organization-provided information is distinguishable from Fixious-verified information.
- People remain accountable for operational decisions; AI is advisory.
- Reporting and participation workflows take priority over decorative engagement.

## Accessibility & Inclusion

The web experience must remain responsive and accessible by keyboard and assistive technology. Provide text-based location entry, visible focus, meaningful labels and errors, and status information that does not rely on color alone.
