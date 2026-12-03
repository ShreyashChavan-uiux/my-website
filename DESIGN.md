# Design System

Editorial portfolio direction modeled on rachelchen.tech: restrained monochrome with a single blue accent, serif display over clean sans body, generous whitespace, quiet 150ms motion. Precision over decoration — brand lives in typography and spacing, not ornament.

## Typography

- **Display/headings:** "Crimson Pro" (serif), weights 500–700, tight tracking (`tracking-tight`), line-height ~1.1–1.2. Applied to all `h1`–`h6` via `globals.css`; use `font-serif` classes only when a non-heading needs it.
- **Body/UI:** Inter, weight 400–500 for prose, 600 for emphasis. Line-height 1.6, body size 16px. Measure ~65–75ch (`max-w-3xl` prose, `max-w-4xl` grids).
- **Meta/labels:** 12px (`text-xs`), uppercase, wide tracking (`tracking-[0.2em]`), `text-muted-foreground/60` — for section labels like "Currently"/"Previously". Never above a page heading (no kickers/eyebrows).
- Scale: h1 `text-4xl md:text-5xl lg:text-6xl`, h2 `text-2xl`, h3 `text-lg`. One obvious step per level; emphasis via weight/size, never gradient text.

## Color

Monochrome + one blue accent. Light is default; dark via `prefers-color-scheme` and `.dark`.

| Token | Light | Dark | Use |
|---|---|---|---|
| `--background` | `#FAFAFA` | `#09090B` | page |
| `--foreground` | `#09090B` | `#FAFAFA` | text |
| `--accent` | `#2563EB` | `#60A5FA` | links, active nav, focus rings, one emphasis per viewport |
| `--muted-foreground` | `#475569` | `#999` | secondary text |
| `--border` | `#E4E4E7` | `#262626` | hairlines, separators |
| `--card` | `#FFFFFF` | `#0A0A0A` | card surfaces |
| `--primary` | `#18181B` | `#FFFFFF` | solid buttons |

Rules: the accent is scarce — one blue moment per viewport (active nav dot, link, or CTA). Secondary text tints from the neutral scale, never gray-on-color surfaces. No gradients.

## Spacing & Layout

- Fixed sidebar `w-48` (desktop), full-width top bar (mobile); main content `md:ml-48`, centered `max-w-3xl` (prose) / `max-w-4xl` (grid).
- Section rhythm: `py-16` page top, `mb-10` between sections, `<Separator className="my-6" />` between major case-study sections.
- More space above a heading than below it (`mb-4` under h2, `mt-6+` before h3 groups).
- Cards: thin `border-border`, `rounded-lg`, `p-6`, `bg-card`. No shadows at rest (portfolio grid may lift with `hover:shadow-lg`). No nested cards.

## Motion

One feel everywhere: 150ms, `cubic-bezier(0.4, 0, 0.2, 1)`, applied globally in `globals.css` to color/bg/border/opacity/transform. Interactions are responses, not performances:

- Links: underline decoration `/30` → accent + thicker underline on hover.
- Cards/images: `hover:scale-105` on images, `hover:shadow-lg` on wrappers.
- No entrance animations, no parallax, no ambient loops.

## Components

- **SidebarNav** (`src/components/navbar.tsx`): name top-left, 4 links; active = `text-accent font-semibold` + 1.5px dot on desktop. Accent dot is the sidebar's one color moment.
- **Footer** (`src/components/footer.tsx`): `border-t`, muted links, © year.
- **Buttons, two roles only:** solid CTA (`bg-primary text-primary-foreground rounded-lg px-8 py-3`) and ghost back-link (`border-border bg-card px-4 py-2 rounded-md`). Solid → `hover:bg-primary/90`; ghost → `hover:bg-muted`.
- **Cards** for grouping only (About info, coming-soon lists). Never as page scaffold filler.
- Focus: `focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2` on every interactive element. Kebab-case variants only.

## Accessibility

Contrast: body ≥4.5:1, large text ≥3:1 (muted-foreground #475569 on #FAFAFA passes). Visible focus rings on all controls; semantic landmarks (`aside`, `nav`, `main`, `footer`); alt text on every image.

## Browser Surfaces

Themed in `globals.css`: 4px scrollbar (border-color thumb), accent focus outlines, 1px underlines with 3px offset on text links, antialiased rendering.

## Voice

First person, plain, specific. "Designing @ Ramp", not "passionate innovator". Buttons name their action ("View My Work", "← All Work"). No exclamation-mark marketing copy on prose pages (coming-soon pages may stay warm).
