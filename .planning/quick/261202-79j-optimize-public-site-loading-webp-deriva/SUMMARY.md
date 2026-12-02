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

The public landing page preloads its high-priority hero photo, uses resized WebP images, shows an inline startup shell before React mounts, provides a useful no-JavaScript fallback, and clears independent image placeholders when each image loads or fails.

## Changes

- Added display-sized WebP derivatives for the primary and reverse logos (744x168), header portrait (584x299), hero photo (820x852), and three reporting photos (500x500, 600x338, 500x500). The logos use lossless WebP; photos use quality 84. Logo alpha is preserved. Public, portal, design exploration, and no-JavaScript surfaces share the optimized logos.
- Kept all supplied PNG and WebP originals unchanged. The PNG Git blob hashes still match their tracked originals.
- Reduced the seven public-page image payloads from 1,548,004 bytes to 384,832 bytes (75.1% less), while retaining appropriately sized images for their display dimensions.
- Added an inline startup skeleton and a semantic no-JavaScript landing page with working links to the reporting status, about, and how-it-works sections.
- Added independent loading, ready, and error state handling for the hero, header portrait, and three lazy-loaded reporting images. Placeholders remain static while loading, then fade out briefly when ready; reduced-motion users receive the same static placeholders with no fade.
- Added an explicit high-priority React DOM preload hint for the hero photo. Below-fold reporting photos remain lazy-loaded.
- Kept the startup skeleton responsive down to narrow mobile widths.
- Preserved and committed the in-progress custom scrollbar restoration as explicitly authorized for this task.

## Verification

- `npm --prefix frontend run build` â€” passed.
- `npm --prefix frontend run lint` â€” passed.
- Inspected built HTML: pre-mount shell and `<noscript>` fallback are present; each fallback navigation target exists.
- Verified derivative dimensions and alpha support where present. Confirmed that the original PNG Git blob hashes are unchanged.
- Captured and inspected the rendered landing page at 1440x900 and 390x844 with Impeccable; both sizes render without visible layout issues.
- Independently pending/error image events and no-JavaScript browser mode were not simulated. The handlers, fallback markup, and fallback navigation targets were checked in source/build output.

## GSD State

This checkout has no `.planning/STATE.md` or `.planning/ROADMAP.md`. Per the executor's absent-state behavior, execution continued without reconstructing project state. The quick task summary is the durable completion record.

## Commits

- `5d761a3` â€” `feat(quick-261202-79j): optimize public-site image loading`
- `edaf740` â€” `perf(quick-261202-79j): resize public landing images`
- `8eed048` â€” `perf(quick-261202-79j): share optimized logos and preload hero`

## Self-Check: PASSED

The plan and summary files exist, all scoped implementation commits are present, and the production build contains the startup shell and no-JavaScript fallback.
