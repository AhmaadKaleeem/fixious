# Fixious design baseline and validation plan

**Status:** Approved starting baseline. Page layouts have not yet been visually validated against completed Fixious screens.

## Approved baseline

- Civic editorial patterns for public information; public-service console patterns for report and administrative work; community-directory patterns for activity discovery.
- IBM Plex Sans for English UI text with a system sans-serif fallback.
- Type scale, 4px spacing scale, responsive gutters, approximately 1120px public and 1280px operational content widths, top navigation for public pages, and a sidebar only for complex workspaces, as specified in DESIGN.md ?4.
- Component radii of 4/6/8/12px by purpose; lists and tables when they support scanning; cards only when useful.
- 60/30/10 as page-composition guidance, not a pixel quota. Preserve readable Mist work surfaces and one Amber primary action per view.
- Oldest-to-newest report timelines, with the current status highlighted.
- Accessibility as a baseline: semantic controls, labels, keyboard support, visible focus, reduced motion, non-colour status cues, WCAG 2.2 AA contrast, and minimum target-size guidance. See DESIGN.md ?6.

## Deferred

- Icon library, dark mode, and Urdu/RTL remain deferred. Urdu requires a complete RTL design and real-content prototype.
- Map/location provider and numeric logo clear-space/minimum-size rules remain open until implementation needs and evidence are available.

## Validation boundary

The approved values are starting implementation decisions, not validation results. Check font rendering, hierarchy, spacing, navigation, content widths, and responsive page composition against actual report, activity, form, and operations screens at the review widths in DESIGN.md ?8. Record the screen, viewport, observed issue, and decision in `docs/design-audit.md`. Do not claim a page layout is visually validated before that review.

`DESIGN.md` is the detailed interface contract. `DESIGN-DECISION-REGISTER.md` is the approval ledger. This file is a review summary, not an independent source of design rules.
