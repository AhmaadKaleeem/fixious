# Fixious design system review

**Status:** Recommendation for approval. Existing locked identity, palette, product truth, English-first direction and accessibility requirements remain binding. This document does not promote proposals in DESIGN.md to approved decisions.

## Proposed visual direction

- Use a **civic editorial** layout for public information, a **public-service console** for reports and operational tasks, and **community-directory** patterns for activity discovery.
- Preserve the supplied logo and exact Forest/Deep/Amber/Mist tokens. Keep Amber for the primary action and sparse emphasis; use status colours only for their defined statuses and always pair them with labels/shapes.
- Keep public navigation at the top. Introduce a sidebar only for a signed-in workspace with enough sections to justify it.
- Prefer readable lists and tables for records. Reserve cards for independent items that benefit from a preview or clear separation.
- Use the existing responsive web requirement; no dark theme and no partial RTL treatment.

## Proposed implementation defaults

| Area | Proposed choice |
|---|---|
| English typeface | IBM Plex Sans, with system sans-serif fallback; test real civic text, numerals and form labels before final sign-off. |
| Type scale | Keep the sizes and line heights proposed in DESIGN.md §4; use 12px only for nonessential captions. |
| Spacing | 4px base scale from DESIGN.md §4. |
| Page gutters | 16px under 480px; 20px at 480–767px; 24px at 768–1023px; 32px at 1024–1439px; 40px at 1440px and above. |
| Content width | About 1120px for public reading and 1280px for operational work; allow wider data tables where useful. |
| Radii | 4/6/8/12px by component purpose; avoid using rounded cards as the default container. |
| Icons | One consistent outline family at about 1.75–2px stroke; no emoji icons. Select the actual library when implementation begins. |
| Motion | Short functional transitions only; honor `prefers-reduced-motion`. |
| Breakpoints | Use the existing review widths (320, 375, 768, 1024, 1280, 1440px) for checks; treat gutter ranges as proposed layout guidance, not framework breakpoints. |
| Timeline | Oldest-to-newest, with current status easy to identify; use only recorded events. |
| 60/30/10 | Keep the palette ratio as brand direction, but interpret it as page composition guidance rather than a pixel quota. On task-heavy screens, prioritize readable Mist work surfaces and a single Amber primary action. |
| Dark mode / Urdu RTL | Not in the current design approval. Revisit with a complete design and real content when those become scheduled scope. |

## Open design decisions to keep explicit

- Logo clear-space and minimum size need original asset guidance or measured approval.
- Exact icon library is not selected.
- Report category/status labels must use the approved product vocabulary and actual API values.
- Organization verification markers require a documented real review process.
- Activity actions must distinguish application from acceptance and attendance.
- Map/location precision must match the source and remain usable through text entry.
- Any change to locked identity, colors, accessibility commitments, or product truth requires explicit approval.

The decision register is the approval ledger; DESIGN.md is the detailed design contract. Do not copy this proposal into the locked section until its individual choices are approved.
