---
name: brand-mark-and-sidebar-redesign
description: Redesigned brand mark as 32x32 SVG geometric SC monogram and fixed left sidebar layout with theme toggle button
metadata:
  type: project
---

- Replaced text-based "SC" logo with geometric monogram using tangential golden-ratio arcs and #E65F2E accent dot in `src/app/icon.svg`
- Fixed left sidebar layout: `fixed inset-y-0 left-0 w-56 px-8 py-8 flex flex-col justify-between` with `mt-12` spacing between logo and nav links
- Replaced bare "Light theme" text with bordered button (border border-border bg-surface hover:border-accent px-3 py-1.5 text-xs) featuring Sun/Moon icon and theme-aware "Light mode" / "Dark mode" label
- All changes verified with `npm run build` — zero warnings or errors