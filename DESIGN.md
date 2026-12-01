# DESIGN.md — Fixious

**Purpose:** Implementation design contract for Fixious, a civic platform for Islamabad.
**Status:** Brand identity, product scope, tone, colour tokens, and the §4 visual baseline are approved. Typography, spacing, navigation, responsive behavior, and composition have been reviewed on the public landing page; report, activity, form, and operations layouts remain unvalidated. Icon library, dark mode, and Urdu/RTL are deferred.

## 1. Product and design objective

Fixious supports two core activities:

1. **Civic reporting:** Citizens submit local problems, follow reports, and understand recorded progress.
2. **Community participation:** Organizations publish volunteer activities and citizens discover or participate in them.

Design for a credible civic service: official but warm, calm and plain during reporting, and welcoming on community pages. Do not make Fixious look like a generic SaaS dashboard, social network, government portal clone, or futuristic AI product.

**Core principle: trust through visible civic information.** Show what is known, what has happened, when it happened, and who is responsible when that information exists. Never simulate trust with invented statistics, decorative verification badges, or unsupported claims.

Design for ordinary people with varied education, literacy and digital experience, including volunteers and field workers. Use familiar words, short instructions and clear next steps; do not assume specialist knowledge or confidence with digital services.

### Product truths (MUST)

- A report status must match the actual state recorded by the product or responsible organization.
- Never imply a report is accepted, assigned, verified, reviewed, or resolved unless the data supports it.
- Distinguish event time from entry time when both are available.
- Do not invent an owner, next step, deadline, resolution, organization credential, attendance count, or impact metric.
- Fixious lists blood donation camps only. It does not assess medical eligibility or guarantee that someone can donate.
- Distinguish expressing interest, requesting a place, and confirmed registration. They are not interchangeable.

## 2. Locked identity

| Item | Locked decision |
|---|---|
| Name | Fixious |
| Symbol | Rounded “F” with an amber dot |
| Wordmark | Two amber dots over the two “i” letters |
| Platform | Desktop-first responsive web; mobile app may be considered later |
| Language | English first; prepare architecture for future Urdu and RTL |
| Tone | Official but warm; plain on reporting screens; more casual on community pages |
| Product focus | Clear report status and history |
| Colour system | Supplied 60/30/10 system and exact tokens below |

### Logo assets

Use the supplied artwork from `assets/`. These files are the source of truth. Do not redraw, recreate with CSS, recolour, distort, crop, add effects to, or replace the artwork.

| Variant | File | Use |
|---|---|---|
| Primary logo | `assets/fixious-logo-primary.png` | Light surfaces and main header |
| Reverse logo | `assets/fixious-logo-reverse.png` | Forest/dark surfaces, dark header or footer |
| Dark symbol | `assets/fixious-symbol-dark.png` | Compact mark on light surfaces |
| Light symbol | `assets/fixious-symbol-light.png` | Compact mark on dark surfaces |
| Wordmark | `assets/fixious-wordmark.png` | Wordmark where the symbol is supplied separately |
| App icon | `assets/fixious-app-icon-1024.png` | App identity/promotional use |
| PWA icon | `assets/fixious-pwa-192.png` | PWA manifest |
| Favicons | `assets/favicon-32.png`, `assets/favicon-16.png` | Browser tabs |

Choose the light or dark variant according to its background. Preserve aspect ratio and use `object-fit: contain`. Keep clear space. Do not substitute emoji, generic lettermarks, or plain text for the supplied logo. If the logo cannot be read at a small size, use the matching symbol asset. Exact minimum size and clear-space measurements are not yet defined.

## 3. Colour system (LOCKED)

The supplied palette is authoritative. Do not add brand colours or change token names/values.

| Token | HEX | Purpose |
|---|---|---|
| `--forest` | `#0F2E26` | Dark ground, header, hero, dark sections; text on light panels |
| `--deep` | `#1B4538` | Raised Forest surface, map tiles, dark cards |
| `--amber` | `#FFB627` | Main action, key marker, active state |
| `--mist` | `#EDF2E6` | Forms, cards, reading panels; text on dark |
| `--mist-line` | `#CBD8C4` | Borders/dividers on Mist |
| `--text-on-dark` | `#EDF2E6` | Main text on Forest/Deep |
| `--text-soft-on-dark` | `#B9CDBF` | Secondary text on Forest/Deep |
| `--text-on-light` | `#0F2E26` | Main text on Mist/white |
| `--text-soft-on-light` | `#3E5A4F` | Secondary text and timestamps on Mist/white |
| `--input-line` | `#6B8576` | Input/tile outlines on light surfaces |
| `--white` | `#FFFFFF` | Cards on Mist |
| `--amber-hover` | `#E6A100` | Amber button hover |

### Status colours and shapes (LOCKED)

Use light values on Mist/white and dark values on Forest/Deep. Always pair colour with the required shape and a text label. Never communicate status through colour alone.

| Status | Light surface | Dark surface | Shape |
|---|---|---|---|
| Success / Resolved | `#1F6B3A` | `#7FD3A2` | Circle |
| Warning / Delayed | `#8A5200` | `#F0C27A` | Triangle |
| Error / Rejected | `#A8261E` | `#F5A89F` | Square |
| Information / In progress, Needs info | `#1F57A3` | `#9DC1F0` | Diamond |

Status colours are semantic, not decorative accents.

### 60/30/10 rules (LOCKED)

- Approx. **60% Forest/Deep**, **30% Mist/white**, **10% Amber**.
- Use dark and light surfaces to establish hierarchy where the page structure supports it; do not force alternating sections into task-heavy screens.
- Amber is rare. If a view has more than three amber elements, remove some.
- Use one Amber primary button per view.
- Status pages and long forms use a Mist panel. Never place long-form text on Forest.

Treat 60/30/10 as page-composition guidance, not a literal pixel quota for every viewport or workflow. The visual balance of actual reporting and operations screens has not yet been validated; prioritize readable work surfaces and task completion when validating implemented layouts.

### Colour restrictions

- Do not add purple/blue gradients, decorative accent colours, or new brand colours.
- Do not use Amber for long text or large competing panels. Use Forest text on Amber controls; do not put white text on Amber.
- Do not use `--mist-line` alone as an input boundary; use `--input-line`.
- Do not repurpose status colours for unrelated categories.
- Do not invent dark mode by inverting this palette. Dark mode is deferred.

## 4. Approved visual baseline (landing page reviewed; product screens remain unvalidated)

The following baseline is approved for implementation. The public landing page was reviewed on 2026-11-30 at 320, 390, 768, 1024, and 1440px. Validate typography, spacing, navigation, responsive behavior, and page composition separately on actual report, activity, form, and operations screens. Approval of these starting defaults is not evidence that an unbuilt page layout has passed visual or usability review. Record evidence and any resulting changes in the design audit and this contract.

### Direction and page families

Use **civic editorial** composition for public information, **public-service console** patterns for reporting, tracking, and operational work, and **community-directory** patterns for activity discovery. These are layout families, not finished page specifications. Let each screen's primary user task and real information hierarchy determine its layout.

- Civic editorial: clear type hierarchy, broad reading areas, restrained navigation.
- Public-service console: task-first forms, structured rows, compact metadata, useful tables.
- Community directory: activity-led listings with organizer, place, date, and purpose visible.

### Typography

Use **IBM Plex Sans** for English UI text with a system sans-serif fallback. Validate it against real report text, addresses, names, numerals, timestamps, and form labels. Load only the font weights needed.

| Role | Size | Weight | Line height |
|---|---:|---:|---:|
| Display (landing headline only) | 40px | 650?700 | 1.12 |
| H1 | 32px | 600?650 | 1.2 |
| H2 | 24px | 600 | 1.25 |
| H3 | 20px | 600 | 1.3 |
| Large body | 18px | 400 | 1.55 |
| Body / form text | 16px | 400 | 1.5 |
| Small body | 14px | 400 | 1.45 |
| Label | 14px | 550?600 | 1.3 |
| Caption | 12px minimum | 450?500 | 1.4 |

Keep long-form lines around 45?75 characters and avoid routinely exceeding 80. Do not use 12px text for essential instructions, form labels, or report details. Use tabular numerals for dates, counts, IDs, and times where supported. Keep operational text readable on mobile.

Urdu is deferred. Evaluate Noto Nastaliq Urdu or Gulzar only in a complete RTL prototype with real content. Arabic-script coverage alone does not guarantee correct Urdu Nasta?liq rendering.

### Spacing and responsive gutters

Use the approved 4px spacing scale: `4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px`. Prefer consistent tokens over arbitrary values. Starting guidance: 8?12px for related metadata, 16?24px within controls and form groups, and 32?48px between distinct content groups. Validate the rhythm on actual screens; do not add empty space or cards for decoration.

Approved starting page gutters: 16px below 480px; 20px at 480?767px; 24px at 768?1023px; 32px at 1024?1439px; 40px at 1440px and above. These are layout guidance, not framework breakpoint requirements. Validate them against actual responsive screens.

### Layout, navigation, and components

- Public reading content: max width about 1120px.
- Operational workspace: max width about 1280px; allow wider tables when useful.
- Use lists for scanning many records, tables for comparison, and cards only for independent items that benefit from separation or preview.
- Do not wrap every section or form field in a card.
- Prefer labels above inputs, visible page titles, familiar navigation, and obvious primary actions.
- Use 4/6/8/12px radii according to component purpose; rounded cards are not the default container.
- Use top navigation for public pages and a sidebar only for sufficiently complex signed-in workspaces. Validate navigation on implemented screens.
- Use the review widths in ?8 (320, 375, 768, 1024, 1280, and 1440px) during responsive checks.
- The icon family is deferred. When icons are needed, use one consistent outline family at approximately 1.75?2px stroke; never use emoji as interface icons.

### Composition and accessibility

Treat the locked 60/30/10 palette as page-composition guidance, not a literal pixel quota for every viewport or workflow. Use dark and light surfaces where they support hierarchy; do not force alternating sections into task-heavy screens. Preserve readable Mist work surfaces and one Amber primary action per view.

Accessibility is part of the approved baseline: semantic controls and labels, keyboard operation, visible focus, zoom and assistive-technology support, reduced-motion support, and states for loading, empty, error, success, disabled, and focus. Meet WCAG 2.2 AA contrast and target-size guidance: normal text needs at least 4.5:1 contrast, and interactive targets need at least 24?24 CSS pixels except where WCAG exceptions apply. Never rely on colour, hover, or motion alone.

Dark mode and Urdu/RTL remain deferred. Implement neither without a complete, separately reviewed design.

## 5. Product-specific experience rules

### Civic report creation

- Make the form immediately understandable. Use a clear title, visible field labels, concise guidance only where it prevents errors, and one clear submit action.
- Preserve entered values after recoverable errors.
- Do not add unnecessary onboarding, marketing copy, or account prompts to the reporting task.
- Location must have a text-based alternative. Do not imply more location precision than the underlying source provides.

### Report details and timeline

Every report detail view must show a current-status summary and chronological event history. Each event should show the recorded status/event, date/time, and explanation where available. Identify the actor/organization only when known.

Show clearly:
- Current recorded state.
- Recorded updates and timestamps.
- Whether further citizen action is required.
- Next step only when confirmed.
- Estimates as estimates, with source/context where available.

Use the locked status colours and shapes. Keep completed events stable. If no history exists, say: **“No status updates have been recorded yet.”** Do not infer delay from elapsed time. If rejected, show the recorded reason if one exists. If more information is needed, state exactly what is requested and how to provide it. Distinguish an organization's resolution update from citizen confirmation if such a mechanism exists.

### Volunteer activities

Show, when available: activity name/purpose, organizer, date/time, location, requirements, capacity/availability, and the actual participation action. Keep useful details visible in discovery results. Do not invent attendance, reviews, impact, or availability. State whether the action expresses interest, requests a place, or confirms registration.

### Organizations

Show organization-provided information distinctly from Fixious-verified information. Use a verification marker only if a real verification process exists and its meaning is documented. Do not invent legal status, partners, founding dates, member counts, awards, or impact statistics.

### Blood donation camps

Use explicit wording such as “Blood donation camp”. Show organizer, date/time, location, and instructions/contact details when available. Do not add eligibility badges, medical screening, risk scores, or eligibility predictions. Suggested note: “Eligibility to donate is determined by the camp’s medical team. Contact the organizer if you have questions about eligibility.”

## 6. Content, interaction, and accessibility

### Voice and microcopy

- Official but warm; calm and direct on reporting screens; welcoming but not overexcited on community pages.
- Use concrete verbs: “Submit report”, “View update”, “Join activity”, “Contact organizer”.
- Keep one clear action verb consistent through a flow.
- Prefer short, scannable sentences. Explain unfamiliar terms where they appear.
- Avoid unsupported hype such as “revolutionary”, “seamless”, “powerful”, or “next-generation”.
- Never claim a report is fixed, verified, assigned, or reviewed unless the data confirms it.
- Error messages should explain what happened, what was saved, and what to do next without blaming the user.

### Public-page claims

- Lead with the two supported journeys: residents submit community reports and follow recorded progress; people discover volunteer activities published by organizations.
- Keep “Report an issue” as the primary public action and activity discovery as the secondary path.
- Describe only recorded progress. Do not promise that a department will respond, assign, or resolve a report by a particular time.
- Do not invent testimonials, impact figures, partners, organization credentials, or public report examples.
- Describe an activity application as a request until an authorized organization approves it; a pending request is not a reserved place.
- Use “verified organization” only after platform-admin verification is recorded.
- State clearly when report submission is unavailable. Frame future actions conditionally until the feature opens.
- Write customer-facing copy in concrete, conversational English. Lead with a resident's task or benefit, keep sentences short, and remove filler, inflated claims, and generic slogans.
- Describe NGO, public-sector, and international expansion as a plan until those partnerships or services exist. Name the intended audience without implying an active partnership.

### Interaction and accessibility (MUST)

- Every visible control must work, or be rendered as non-interactive text.
- Use buttons for actions and links for navigation.
- Provide visible keyboard focus and keyboard operation for menus, dialogs, filters, and custom controls.
- Use semantic HTML and programmatic labels; associate validation errors with their fields.
- Support zoom and assistive technology. Respect `prefers-reduced-motion`.
- Do not rely on hover, colour, or animation to communicate essential information.
- Meet WCAG contrast requirements; normal text needs at least 4.5:1 contrast. Interactive target size must meet WCAG 2.2 AA requirements (24×24 CSS px minimum, subject to its exceptions); larger touch targets are preferable.
- Design loading, empty, error, success, disabled, and focus states, not just the ideal screenshot.

## 7. Anti-generic-design rules for coding agents

The goal is not visual weirdness. It is deliberate design that fits Fixious.

### MUST

- Use the supplied logo, exact locked colour tokens, and actual product behavior.
- Design each page around its primary user task and real information hierarchy.
- Use the defined status colours, shapes, and text labels.
- Use the approved starting tokens in ?4 and validate them against actual screens.
- Use real product screens and real civic data only when available and approved.
- Label demo content clearly in development.
- Test long names, addresses, missing fields, delayed updates, empty histories, and recoverable errors.

### MUST NOT

- Add purple/blue gradients, glow orbs, glassmorphism, decorative blobs, or unrelated accent colours.
- Replace or alter the logo.
- Default every page to a centered hero plus three equal feature cards.
- Wrap every content group in identical rounded cards.
- Create fake dashboards, maps, report timelines, testimonials, metrics, or organization credentials.
- Use colour alone for status.
- Make the whole interface dark just because Forest is the brand ground.
- Add decorative animation, parallax, auto-playing motion, or scroll effects.
- Add a chatbot, AI sparkle, or assistant bubble without an approved, specific user job.
- Use emoji as interface iconography, placeholder text as labels, fake filters, or inert buttons.
- Treat an uninspected page layout as visually validated.
- Implement partial Urdu/RTL before an explicit localization decision.

### SHOULD

- Use familiar interaction patterns; depart from convention only when it materially improves the task.
- Let real report and activity information provide visual interest.
- Use lists/tables when they serve scanning or comparison better than cards.
- Use real content in design reviews, not only ideal placeholder data.
- Ask before changing a locked decision or making an unsupported product assumption.

Before adding an element, ask: **What user task does it support? Why is this treatment better than a simpler one? Is its behavior real? Does it work without colour, hover, or motion? What happens when data is missing or wrong?** If there is no clear answer, omit it or ask.

## 8. Frontend implementation and quality gates

- Define approved design tokens centrally using CSS custom properties or the project's existing token mechanism. Do not scatter raw HEX values or arbitrary spacing values through components.
- Reuse product components where useful, such as `ReportStatus`, `ReportTimeline`, `ReportSummary`, `ActivityListItem`, and `OrganizationSummary`.
- Define status colour/shape mappings once, not separately on each page.
- Keep data/state logic separate from presentation where the project architecture supports it.
- Use native semantic elements where possible. Avoid unnecessary ARIA when native semantics already express behavior.
- Keep loading, error, and empty states near the component that owns the data.
- Load only the font weights/scripts needed. Avoid large decorative assets and animation libraries without a task benefit.
- Keep map functionality progressive: reporting must retain a text-based location path.

Before merging a page, verify:
- Contrast, keyboard navigation, visible focus, and reduced-motion behavior.
- Layout at 320, 375, 768, 1024, 1280, and 1440px widths.
- Long names/addresses, missing data, loading, empty, and error states.
- Every visible action is connected to a real supported behavior.
- Status is understandable through text and shape, not colour alone.
- No fabricated civic information or unapproved design decisions have entered the page.

## 9. Deferred decisions and validation limits

| Area | Status |
|---|---|
| Typography, spacing, navigation, responsive gutters, and page families | Approved starting baseline in ?4; reviewed on the landing page, not globally validated. |
| Page-specific layouts | Landing page reviewed; report, activity, form, and operations screens must be validated when implemented. Do not claim validation before inspection. |
| Icon library | Deferred; select when an implemented screen has a concrete need for icons. |
| Dark mode | Deferred; do not implement without a separate design approval. |
| Urdu/RTL | Deferred; requires a complete RTL design and real-content prototype. |
| 60/30/10 interpretation | Approved as composition guidance, not a literal per-viewport quota. |
| Report timeline | Oldest-to-newest, with current status clearly highlighted; show only recorded events. |
| Status/category vocabulary | Must match the PRD and backend-supported values. |
| Organization verification marker | Show only when a real platform-admin verification decision is recorded; distinguish verified facts from organization-provided claims. |
| Participation language | ?Apply? is a request; approval means accepted to participate, not attendance or a reservation before approval. |
| Location provider/precision | Decide when map/location integration is scheduled; retain text entry and describe precision honestly. |
| Logo minimum size and clear space | Obtain original asset guidance or approve measured values before enforcing numeric constraints. |

If an implementation decision is not covered here, use the simplest accessible option that fits the task. Ask when it changes product behavior, identity, privacy, or an approved design rule. Do not invent a new brand or product rule.
