# Fixious design audit

**Status:** Landing page reviewed in-browser on 2026-11-30. The approved design contract remains a starting baseline for unbuilt product screens.

## V1 checkpoint

The current V1 preserves the existing Fixious hero, branded navigation, scrollbar
control, footer, and three-stage civic reporting journey with supplied photography.
Scroll-synchronized route drawing, sequential checkpoint activation, and pinned
desktop storytelling remain follow-up work after V1 review.

## Locked identity and product truth

- Preserve the supplied Fixious logo and exact Forest/Deep/Amber/Mist tokens.
- Keep the desktop-first responsive web and English-first direction; Urdu/RTL and dark mode are deferred.
- Use the approved official-but-warm voice and truthful report states.
- Public API/UI projections never expose personal identity or contact information. Visibility and anonymity remain separate product controls.
- Organization verification requires a recorded manual platform-admin decision, including explicit approval of the nominated first manager.
- Status meaning uses the approved semantic colours, required shapes and text labels.

## Approved design starting baseline

The approved layout families, type and spacing values, gutters, widths, navigation, radii, composition guidance, and accessibility requirements are recorded in DESIGN.md ?4 and ?6 and summarized in DESIGN-DECISION-REGISTER.md. Values are approved as starting defaults, not visually validated outcomes.

## Landing page review (2026-11-30)

- Implemented the public landing page with the supplied primary/reverse logos and transparent `assets/hero_img.png`. The original photo was preserved; a clean Amber circle sits behind it, and the photo retains its transparent organic edge. The CSS dot texture was removed without adding a replacement texture.
- Captured and inspected the rendered page at 1440×900, 1024×768, 768×1024, 390×844, and 320×800. The two-column hero becomes a single column on mobile; no horizontal overflow appeared at 320px. The headline uses the approved 40px display size, with 36px at the narrowest width.
- Checked the public sections, footer, report call to action, and `/sign-in` placeholder. Mobile browser interaction confirmed menu open/close state, Escape behavior, and navigation to the sign-in placeholder. The report and sign-in destinations clearly state that account/report workflows are not available yet.
- Impeccable and Taste critique found the 768px desktop composition crowded the headline against the image and the primary action lacked a clear press response. The tablet breakpoint now stacks the hero and switches to the accessible mobile menu; the Amber/Forest report action has restrained hover, press, and arrow movement. Supporting text on Mist was also adjusted to the approved light-surface text token.
- The public navigation now stays available while scrolling, uses a Forest underline for hover/focus feedback, and animates the mobile disclosure panel with opacity and a short vertical shift. The Impeccable motion capture measured the desktop underline at 160–180ms normally and 0.01ms with reduced motion; its motion review passed.
- The desktop navigation now gives the logo, centered section links, and account actions distinct alignment zones. Current-section feedback updates while scrolling and handles the short final section at page end.
- Refined the navbar art to match the supplied reference: the official logo sits before the grayscale cleanup-person image; an inline SVG clips the photo into an Amber dome with a bowl-shaped lower edge and a fine Mist outline. The moving van navigation marker has since been removed; active navigation still uses the link underline. The 1672×941 desktop capture showed the dome fully above the pill; the 1024×768 layout uses the compact menu. At 390×844 the menu opened with no horizontal overflow. Earlier desktop checks confirmed the section links resolve, search opens and focuses its input, and the Get Started link targets the sign-in placeholder.
- A controlled Chromium run at 390×844 with reduced motion enabled verified the mobile menu's open state, Escape close, reopen, and section-link close. The toggle label and `aria-expanded` state matched the dialog after each step; the browser reported no page errors.
- The landing entrance now coordinates a brief navigation arrival, headline reveal, supporting copy, staggered actions, and the circle/photo overlap. The photo and circle entrance starts when the supplied image is ready. The sequence runs only when reduced motion is not requested; page content remains visible before it begins.
- Browser capture showed no page errors. The only console message was React's development-tools suggestion.
- A follow-up polish highlights only the hero verb “Report” with a narrow Amber marker and Forest text; it adds a key 10% accent without setting the whole heading in Amber. The active navigation underline uses Forest, while the route artwork retains Amber. The expanded compact menu now has a fine divider, the search control has visible keyboard focus, and the menu glyph animates with transforms only.
- The native document scrollbar remains hidden across browser engines without disabling document scrolling. Fine-pointer desktop layouts expose a 24px keyboard-focusable scrollbar hit area with a slim Amber thumb; track clicks and `End` keyboard navigation were observed moving to the page end. The mobile layout omits that control and preserves the browser's touch-scroll path. The non-interactive 3px top line still indicates document progress.
- The browser tab declares 16px and 32px Fixious favicons plus an Apple touch icon; all declared assets returned HTTP 200 in the local app. Chromium captures at 320, 375, 480, 768, 1024, 1280 and 1440px showed no page errors; the custom scrollbar appears at desktop breakpoints and stays out of the mobile accessibility tree.
- Following “How it works” at 1440×900 initially placed its heading beneath the sticky navigation. A desktop-only scroll margin now clears the heading below the navigation; a repeat capture confirmed the title is visible and showed no page errors.
- The bottom of the landing page moves from a cream report prompt to the forest-green civic roles section and back to the forest-green activities section. The footer now begins on a straight edge; the animated wave transition has been removed. Amber route lines link the reporting journey to Islamabad and Rawalpindi. The supplied city collage was not used because it is not documentary photography.
- The intended audience includes ordinary people with varied education, literacy and digital experience, including volunteers and field workers. Product and design guidance now calls for familiar words and clear next steps.
- Landing copy now leads with “Report a local issue. Follow its recorded updates.” and states that reporting is not open yet. Reporting steps use conditional wording for team review and recorded updates; activity copy distinguishes browsing from requesting to join. Longer-term NGO, public-sector, and international expansion is described as a plan, not an existing partnership.
- Build and lint pass for the latest copy and section changes. The refreshed copy and final lower-section composition were not re-captured in a browser during this update.

## Implementation evidence still needed

- Identity, report, activity, form, and operations product screens do not yet exist; their actual information hierarchy, page composition, and responsive behavior still need review.
- Component-level loading, empty, error, success, focus, and disabled treatments still need inspection when implemented.

## Validation required before calling a screen complete

The landing page was reviewed at 320, 390, 768, 1024 and 1440px. Review later product screens at the full approved widths (320, 375, 768, 1024, 1280 and 1440px). Check real report text, names, addresses, missing and long content, form errors, status history, keyboard operation, visible focus, contrast, touch targets and reduced-motion behavior. Record evidence and changes here; keep the product contract and decision register synchronized.
