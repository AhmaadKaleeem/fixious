# Existing design audit

This audit records what the current design contract says. It does not approve the proposals below or change the product design.

## Confirmed decisions

- Fixious name, supplied rounded-F/amber-dot logo artwork, and supplied logo variants.
- Desktop-first responsive web; English first, with future Urdu/RTL support in mind.
- Official but warm voice; plain civic-reporting flows and warmer community pages.
- Exact Forest/Deep/Amber/Mist/supporting color tokens, semantic status colors and shapes, and the stated 60/30/10 brand direction.
- Truthful report states and histories; no invented ownership, verification, metrics, or outcomes.
- Accessibility requirements include semantic controls, keyboard support, focus visibility, reduced-motion support, non-color status cues, and WCAG contrast/target guidance.

## Existing but incomplete

- Layout families are recommended for public reading, reporting work, and activity discovery, but are proposals rather than approved templates.
- Typography, type scale, spacing, gutters, content widths, radii, icon family, navigation, and breakpoints have example values but are not approved.
- Empty, loading, error, focus, disabled, and success behavior is required, but component-level patterns are not specified.
- Dashboard guidance emphasizes real data and operational roles; no approved dashboard layout or visual pattern is defined.
- Responsive design is required, and screen widths are named for review, but breakpoint rules are still proposals.

## Unresolved decisions

See `DESIGN.md` §9 and `DESIGN-DECISION-REGISTER.md`. They leave visual direction, English/Urdu typography, layout tokens and widths, navigation, component treatments, responsive breakpoints, dark mode, the scope of 60/30/10, timeline ordering, backend status/category vocabulary, verification semantics, participation action semantics, location provider/precision, and logo clear-space/minimum size open or pending.

## Conflicts and inconsistencies

- The original `DESIGN.md` and `README.md` logo paths did not match the lowercase root `assets/` directory. Their paths now resolve to the supplied files.
- The frontend still contains Vite starter content and purple/default light-dark styling. This conflicts with the locked Fixious design direction if reused, but it is scaffolding rather than an implemented Fixious interface.
- No UI or backend workflow is implemented yet. The PRD and database specification define intended states, but there are no runtime values to validate visual mappings against.

## Recommendations requiring approval

- Approve or revise the proposed visual direction and specific type/layout/component defaults before treating them as shared design tokens.
- Decide how 60/30/10 applies to task-heavy signed-in screens, and confirm report timeline ordering and participation action wording against product behavior.
- Define organization-verification and location-precision meanings before adding visible badges or map claims.
- Obtain or approve logo clear-space and minimum-size values before enforcing numeric measurements.

Do not change the brand assets or promote any proposal while these decisions remain open.
