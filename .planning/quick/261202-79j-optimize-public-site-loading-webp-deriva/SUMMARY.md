---
quick_task: 261202-79j
status: complete
completed: 2026-12-02
tasks: 3
commits:
  - 5d761a3
  - edaf740
---

# Quick Task: Optimize public-site loading Summary

The public landing page now downloads lossless WebP branding and header art, shows an inline startup shell before React mounts, provides a useful no-JavaScript fallback, and clears independent image placeholders when each image loads or fails.

## Changes

- Added display-sized WebP derivatives for the primary and reverse logos (744×168), header portrait (584×299), hero photo (820×852), and three reporting photos (500×500, 600×338, 500×500). The logos use lossless WebP; photos use quality 84. Logo alpha is preserved, and the two logos and portrait were visually inspected.
- Kept all supplied PNG and WebP originals unchanged. The PNG Git blob hashes still match their tracked originals.
- Reduced the seven public-page image payloads from 1,548,004 bytes to 384,832 bytes (75.1% less), while retaining appropriately sized images for their display dimensions.
- Added an inline startup skeleton and a semantic no-JavaScript landing page with working links to the reporting status, about, and how-it-works sections.
- Added independent loading, ready, and error state handling for the hero, header portrait, and three lazy-loaded reporting images. Placeholders remain static while loading, then fade out briefly when ready; reduced-motion users receive the same static placeholders with no fade.
- Kept the startup shell's two-column skeleton responsive down to narrow mobile widths.
- Preserved and committed the in-progress custom scrollbar restoration as explicitly authorized for this task.

## Verification

- `npm --prefix frontend run build` — passed.
- `npm --prefix frontend run lint` — passed.
- Inspected built HTML: pre-mount shell and `<noscript>` fallback are present; each fallback navigation target exists.
- Verified derivative dimensions and alpha support where present. Confirmed that the original PNG Git blob hashes are unchanged.
- Browser interaction and screenshot checks for independent load/error events, pending lazy images, and reduced-motion rendering were not run because Chrome/Edge and Chrome DevTools MCP are unavailable in this environment.

## GSD State

This checkout has no `.planning/STATE.md` or `.planning/ROADMAP.md`. Per the executor's absent-state behavior, execution continued without reconstructing project state. The quick task summary is the durable completion record.

## Commits

- `5d761a3` — `feat(quick-261202-79j): optimize public-site image loading`
- `edaf740` — `perf(quick-261202-79j): resize public landing images`

## Self-Check: PASSED

The plan and summary files exist, both implementation commits are present, and the production build contains the startup shell and no-JavaScript fallback.
