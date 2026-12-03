# Design System

High-craft modern portfolio in the Linear / Vercel / Stripe vein: dark-mode-first, elevated glass and hairline surfaces, radial spotlight gradients, bento project cards, and spring-physics motion. Tactile and precise — every surface feels layered, every interaction responds.

## Typography

- **Display/headings:** Plus Jakarta Sans (Google Fonts), weights 600–800, tight tracking (`tracking-tight`), line-height 1.1–1.2. High-contrast modern sans — no serif.
- **Body/UI:** Inter, 400–500 prose, 600 emphasis, line-height 1.6.
- **Badges/meta:** `ui-monospace` stack (SF Mono / JetBrains Mono fallback), 11–12px, uppercase or `tracking-wide`, muted-foreground — for status chips, section labels, and technical metadata. Monospace is for data and badges, not prose.
- Scale: h1 `text-4xl md:text-6xl`, h2 `text-2xl md:text-3xl`, h3 `text-lg`. Emphasis via weight/size only, never gradient text on copy.

## Color

Dark-first. Default theme is deep near-black; light theme is crisp near-white. Toggle via `.dark` class + `prefers-color-scheme` default.

| Token | Dark (default) | Light | Use |
|---|---|---|---|
| `--background` | `#08090A` | `#FAFAFA` | page |
| `--foreground` | `#F5F6F7` | `#0B0C0D` | text |
| `--card` | `rgba(255,255,255,0.03)` glass | `#FFFFFF` | elevated surfaces |
| `--border` | `rgba(255,255,255,0.08)` | `#E4E4E7` | hairlines (1px, low-contrast) |
| `--accent` | `#7C8CF8` (indigo-violet) | `#5B5BD6` | links, active states, one emphasis per viewport |
| `--muted-foreground` | `#9BA1A6` | `#52565B` | secondary text |

Rules: hairlines over fills — elevate with 1px borders and soft shadows, not gray blocks. Radial spotlight gradients (accent at ~8% alpha) sit behind hero and key sections as atmosphere, never behind body copy. Accent is scarce: one colored moment per viewport.

## Spacing & Layout

- Same shell: fixed `w-48` sidebar on desktop, top bar on mobile; content `max-w-4xl` (grids) / `max-w-3xl` (prose).
- Bento project grid: `md:grid-cols-2`, `gap-4` (tight), generous vertical rhythm (`py-16` page top, `mb-12` between sections).
- Cards: `rounded-xl`, 1px hairline border, glass `bg-card`, inner padding `p-5`–`p-6`. No nested cards.
- Floating glass navbar (mobile): fixed bottom, `backdrop-blur-xl`, hairline top border, rounded-full, `bg-background/70`.

## Motion

Spring-physics choreography via framer-motion. One motion language:

- **Springs:** `stiffness 260, damping 24` for entrances; `stiffness 300, damping 30` for hovers. No bounce/elastic overshoot by reflex.
- **Page entrance:** staggered fade+rise (opacity 0→1, y 16→0, 40–60ms stagger, capped at ~400ms total) on hero and primary content. Content is visible without JS (animate from visible defaults; CSS-only fallback via `@media (prefers-reduced-motion)`).
- **Hover:** magnetic tilt on project cards (rotateX/rotateY ≤6°, perspective 1000px, spring return); child carries motion (`.card:hover .card-surface`), hovered element's pointer target never moves. Scale 1.02 max.
- **Feedback:** 150ms color/border responses; press states scale 0.98.
- **Reduced motion:** `useReducedMotion()` gates all transforms; opacity/color transitions remain.
- Exit faster than entrance. One authored focal moment per page (hero entrance), everything else quiet support.

## Components

- **ProjectCard (bento):** glass card, hairline border, image with rounded inner container, monospace status badge (top-right), title + status row. Hover: border brightens to accent/40, subtle lift, image scale 1.03, spotlight glow follows (radial gradient at pointer, low alpha).
- **SidebarNav:** name top, links with active indicator (2px accent bar or dot); on mobile becomes floating glass dock.
- **Footer:** hairline top border, muted links, © year.
- **Buttons:** primary (`bg-foreground text-background rounded-lg`) and ghost (`border hairline`). Focus rings accent, 2px, offset 2.
- **Badges:** monospace, `border` hairline, `rounded-full`, `px-2.5 py-0.5`, `text-[11px]`.

## Accessibility

Contrast ≥4.5:1 body, ≥3:1 large text in both themes. Focus-visible on all controls; semantic landmarks; alt text; `prefers-reduced-motion` honored globally; touch targets ≥44px on mobile dock.

## Browser Surfaces

4px scrollbar themed to border color; accent selection background; themed caret; antialiased.
