# Fixious — Agent Compliance Checklist

Use this checklist for every page or substantial UI change. Mark each item **Pass / Partial / Fail / N/A**. A page must not be approved with a failure on a mandatory requirement.

## 1. Brand compliance
- [ ] Uses the supplied Fixious logo and wordmark without distortion.
- [ ] Preserves the exact approved Forest, Deep, Amber, Mist, and supporting token values.
- [ ] Does not introduce decorative brand colours.
- [ ] Uses Amber sparingly and follows the one-primary-Amber-action rule.
- [ ] Respects the defined 60/30/10 system or cites an approved exception.
- [ ] Uses the correct status colour pair for the surface.
- [ ] Uses the required status shape as well as status text.

## 2. Typography
- [ ] Uses the approved typeface and type tokens (once approved).
- [ ] Body text is readable at normal zoom and is not reduced to fit a layout.
- [ ] Long-form line length is generally 45–75 characters.
- [ ] Heading hierarchy is meaningful and semantic.
- [ ] Metadata is secondary but still legible.
- [ ] Long titles, addresses, names, and reference IDs wrap safely.
- [ ] Urdu/RTL has not been partially enabled without approval.

## 3. Spacing and layout
- [ ] Uses the approved spacing scale (once approved).
- [ ] Alignment and gutters are consistent within the page.
- [ ] Spacing separates meaningful groups rather than padding thin content.
- [ ] Layout reflects the user's task, not a generic template.
- [ ] Cards are used only where they help grouping or preview.
- [ ] Lists/tables are used when scanning or comparison is the primary task.
- [ ] No unnecessary nested containers.
- [ ] No default three-column feature grid unless the content genuinely calls for it.

## 4. Components
- [ ] Every visible control has a real, supported behavior.
- [ ] Buttons are actions; links are navigation.
- [ ] Labels are visible and programmatically associated with fields.
- [ ] Inputs include appropriate help, validation, and error recovery.
- [ ] Buttons have hover, focus, active, disabled, and loading states as relevant.
- [ ] Status indicators use text, shape, and colour.
- [ ] Dialogs are keyboard accessible and used only when appropriate.
- [ ] Empty, loading, error, and confirmation states are designed.
- [ ] No component duplicates an existing approved pattern without reason.

## 5. Accessibility
- [ ] Text contrast meets WCAG AA.
- [ ] Meaningful controls and boundaries meet applicable non-text contrast requirements.
- [ ] Keyboard-only use is possible.
- [ ] Focus is visible and follows a logical order.
- [ ] Icon-only controls have accessible names.
- [ ] Errors and help text are associated with the correct fields.
- [ ] Status and validation do not rely on colour alone.
- [ ] Reduced motion is respected.
- [ ] Zoom and text resizing do not break the layout.
- [ ] Touch targets meet at least 24×24 CSS px; larger primary targets are preferred.

## 6. Responsiveness
- [ ] Tested at 320px, 375px, 480px, 768px, 1024px, 1280px, and 1440px.
- [ ] No page-level horizontal overflow at 320px.
- [ ] Navigation changes structure appropriately on narrow screens.
- [ ] Report status and primary action remain easy to find.
- [ ] Wide tables are deliberately adapted, not silently clipped.
- [ ] Long addresses and organization names remain readable.
- [ ] Forms are not compressed into narrow multi-column layouts on phones.

## 7. Product-specific UX
- [ ] Reporting asks only for information required by the actual workflow.
- [ ] Location has a text alternative to map interaction.
- [ ] Submission confirmation appears only after server acceptance.
- [ ] Report reference is shown only if one exists.
- [ ] Report timeline contains actual events and timestamps only.
- [ ] Estimates are explicitly labeled as estimates.
- [ ] Unknown ownership, responsibility, and next steps are not invented.
- [ ] Volunteer listings show supported activity facts and actual registration semantics.
- [ ] Organization credentials and verification are not fabricated.
- [ ] Blood donation camp pages do not make medical eligibility decisions or guarantees.

## 8. Anti-AI-slop compliance
- [ ] No unrequested purple/blue gradients, glow orbs, glassmorphism, or decorative blobs.
- [ ] No generic AI illustration or filler stock imagery on task pages.
- [ ] No fake dashboard, fake map, fake timeline, or invented metrics.
- [ ] No fabricated testimonials, organization logos, partner claims, or civic impact figures.
- [ ] No repeated rounded-card treatment for every section.
- [ ] No oversized headline where the task does not justify it.
- [ ] No gratuitous scroll animation, parallax, or looping movement.
- [ ] No decorative chatbot or AI sparkle without an approved job.
- [ ] No emoji used as interface iconography.
- [ ] No inert buttons, fake filters, or nonfunctional navigation.
- [ ] Every visual choice can be explained by the task, content, brand, or accessibility need.

## 9. Review decision
- [ ] All mandatory checks pass.
- [ ] Any proposed design-system changes are recorded in the decision register.
- [ ] No undecided proposal has been silently treated as finalized.
- [ ] Reviewer has checked the page in use, not only as a static screenshot.

**Release rule:** Any failure involving fabricated civic data, false report progress, inaccessible primary actions, incorrect status semantics, or medical eligibility claims blocks release.

## 10. Agent tooling
- [ ] Repo-scoped Codex plugins are declared in `.agents/plugins/marketplace.json` and enabled in `.codex/config.toml`.
- [ ] Review plugin lifecycle hooks before trusting them.
- [ ] Experimental agent runtimes such as DeepSeek Harness use isolated local development data, never real civic reports, personal information, or production credentials.
- [ ] Adding an agent runtime to the Fixious application or deployment requires a separate architecture decision.
