# Fixious Design Decision Register

This register records approved decisions and deferred choices. Approved starting baselines guide implementation; they are not proof that an implemented page has passed visual or usability review.

| Design area | Status | Approved baseline / next action |
|---|---|---|
| Product name and logo | Finalized | Preserve the supplied Fixious wordmark, rounded F, amber dot, and amber dots on both i letters. |
| Platform direction | Finalized | Desktop-first responsive web; mobile app may be considered later. |
| Language | Finalized | English first; preserve the option for future Urdu/RTL. |
| Product tone | Finalized | Official but warm; calm reporting and warmer community pages. |
| Intended audience | Finalized | Ordinary people with varied education, literacy and digital experience, including volunteers and field workers; use familiar words and clear next steps. |
| Core trust model | Finalized | Truthful report status and recorded event history. |
| Brand colours and status shapes | Finalized | Preserve supplied tokens and semantic status colour/shape pairs. |
| Accessibility | Approved baseline | Semantic controls, keyboard operation, visible focus, reduced motion, non-colour status cues, WCAG 2.2 AA contrast and target-size guidance; see DESIGN.md ?6. |
| Blood donation scope | Finalized | List camps only; no medical eligibility decision. |
| Visual direction | Approved baseline; unvalidated | Civic editorial for public pages, public-service console for operational work, community-directory patterns for activity discovery. Validate actual screens. |
| English typeface | Approved baseline; unvalidated | IBM Plex Sans with system sans-serif fallback. Check real content and loading in implemented screens. |
| Type scale | Approved baseline; unvalidated | Values in DESIGN.md ?4; validate hierarchy on actual report, activity, form and operations screens. |
| Spacing scale | Approved baseline; unvalidated | 4px base scale in DESIGN.md ?4; validate rhythm on actual screens. |
| Page gutters | Approved baseline; unvalidated | Responsive starting values in DESIGN.md ?4; validate at the required review widths. |
| Content widths | Approved baseline; unvalidated | About 1120px public reading / 1280px operational work; validate against real content. |
| Navigation | Public landing reviewed; portal navigation pending | Top navigation for public pages; sidebar only for sufficiently complex signed-in workspaces. Landing navigation has centered section links, active-section feedback, and an accessible responsive menu; signed-in portal navigation has not been implemented. |
| Component radii | Approved baseline; unvalidated | 4/6/8/12px by component purpose; avoid universal card containers. |
| Iconography | Deferred | No library selected. Select one outline family only when implementation has a concrete need. |
| Motion | Landing page reviewed | Keep useful, restrained transitions with a reduced-motion path. The moving truck navigation marker and animated footer edge have been removed; see docs/design-audit.md. |
| Responsive breakpoints | Landing page reviewed; other layouts pending | Gutter ranges in DESIGN.md ?4; landing layout reviewed at 320, 390, 768, 1024, and 1440px. Review other layouts at 320, 375, 768, 1024, 1280 and 1440px. |
| 60/30/10 application | Approved | Page-composition guidance, not a literal pixel quota; task screens must remain readable and usable. |
| Dark mode | Deferred | Do not implement without a separate design. |
| Urdu typeface and RTL | Deferred | Evaluate with a complete RTL design and real-content prototype. |
| Report timeline | Approved | Oldest-to-newest; highlight current status and show only recorded events. |
| Report privacy | Approved product constraint | Visibility and anonymity are independent. Public responses never expose personal identity or contact details. |
| Organization verification | Approved product constraint | Manual platform-admin verification; the administrator separately approves the nominated first manager. Define evidence criteria when implementing the workflow. |
| Participation semantics | Approved product constraint | Apply is a request; approval is subject to available capacity and is not attendance. |
| Location provider and precision | Deferred | Decide when map integration is scheduled; text entry remains available. |
| Logo minimum size and clear space | Needs measurement | Follow original asset guidance or approve measured values before adding numeric constraints. |
| Page-level validation | Partial | Public landing page reviewed on 2026-11-30; portal, report, activity, form, and operations layouts still need implemented-screen review. Record findings in docs/design-audit.md. |
