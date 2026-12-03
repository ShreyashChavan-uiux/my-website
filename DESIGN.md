---
version: alpha
name: Rachelchen
description: |
  Rachel Chen's design system embodies a clean, minimalist aesthetic that
  prioritizes clarity and intentional spacing. The visual language is grounded
  in a warm, approachable primary accent (#E65F2E) that punctuates an otherwise
  neutral canvas of white and deep ink tones. The typography system employs a
  mix of serif (Libre Baskerville) and sans-serif typefaces (Arial, twkLausanne)
  to create hierarchy without visual noise. The overall impression is
  professional yet human—a portfolio site that reflects the designer's
  philosophy of "building for fun" through precise, purposeful visual decisions.
  Generous whitespace and sharp corners (no rounded corners on interactive
  elements except buttons) reinforce a contemporary, refined aesthetic.
source:
  url: "https://www.rachelchen.tech/"
  pagesAnalyzed: 6
  extractedAt: 2026-12-03
  tokensMeasured: true
colors:
  primary: "#E65F2E"
  canvas: "#FFFFFF"
  on-primary: "#FFFFFF"
  ink: "#32404F"
typography:
  display:
    fontFamily: "Libre Baskerville"
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -1.92px
  heading-md:
    fontFamily: "Libre Baskerville"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.72px
  heading-sm:
    fontFamily: "Libre Baskerville"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.56px
  heading-xs:
    fontFamily: "Libre Baskerville"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.36px
  body-sm:
    fontFamily: twkLausanne
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  body-sm-arial:
    fontFamily: Arial
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  nav:
    fontFamily: Arial
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0px
  button-md:
    fontFamily: Arial
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0px
  button-sm:
    fontFamily: twkLausanne
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0px
    textTransform: capitalize
rounded:
  none: 0px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 40px
  xxxl: 48px
  section: 56px
  band: 64px
elevationStrategy: color-blocking
themes:
  derived: dark   # the other theme is the site's measured palette
  light:
    bg: "#FFFFFF"
    surface: "#F7F7F7"
    surfaceRaised: "#EFF0F0"
    text: "#32404F"
    textMuted: "#7A838D"
    border: "#E6E8EA"
    accent: "#E65F2E"
    accentFg: "#000000"
    focusRing: "#E65F2E"
    elevation: shadow
  dark:
    bg: "#130D0B"
    surface: "#211C1A"
    surfaceRaised: "#2D2826"
    text: "#FEF9F7"
    textMuted: "#A59F9D"
    border: "#393432"
    accent: "#E65F2E"
    accentFg: "#0B0B0C"
    focusRing: "#E65F2E"
    elevation: "border+surface"
  contrastFailures:
    - "light: muted on bg = 3.85:1 (needs 4.5:1)"
components:
  button-text:
    typography: "{typography.button-md}"
    textColor: "color(srgb 0.196078 0.25098 0.309804 / 0.4)"
    height: 32px
    rounded: "3.35544e+07px"
  button-text-sm:
    typography: "{typography.body-sm-arial}"
    textColor: "color(srgb 0.196078 0.25098 0.309804 / 0.4)"
    height: 22.5px
  button-primary:
    typography: "{typography.button-sm}"
    textColor: "{colors.on-primary}"
    height: 23px
    padding: "4px 6px 4px 6px"
    backgroundColor: "{colors.primary}"
  navigation:
    typography: "{typography.button-md}"
    textColor: "{colors.ink}"
    height: 96px
  navigation-sm:
    typography: "{typography.button-md}"
    textColor: "{colors.ink}"
    height: 42px
  footer:
    typography: "{typography.button-md}"
    textColor: "{colors.ink}"
    padding: "24px 0px 24px 0px"
  link:
    typography: "{typography.body-sm}"
    textColor: "{colors.ink}"
  link-2:
    typography: "{typography.body-sm-arial}"
    textColor: "color(srgb 0.196078 0.25098 0.309804 / 0.45)"
states:
  other-hover:
    target: other
    state: hover
    opacity: 1
  other-disabled:
    target: other
    state: disabled
    backgroundColor: "rgba(0, 0, 0, 0)"
breakpoints:
  - width: 375
    containerWidth: 343
    gridColumns: 1
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 40
    bodyPx: 16
    sectionPaddingX: 0
  - width: 768
    containerWidth: 736
    gridColumns: 2
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 40
    bodyPx: 16
    sectionPaddingX: 0
  - width: 1024
    containerWidth: 992
    gridColumns: 2
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 40
    bodyPx: 16
    sectionPaddingX: 0
  - width: 1280
    containerWidth: 816
    gridColumns: 3
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 64
    bodyPx: 16
    sectionPaddingX: 0
  - width: 1440
    containerWidth: 923
    gridColumns: 3
    navLinksVisible: 4
    menuToggleVisible: true
    headingPx: 64
    bodyPx: 16
    sectionPaddingX: 0
coverage:
  statesFound: 26
  gradientsFound: 0
  rolesUnassigned: 0
  archetypesUnnamed: 0
  archetypesDetected: 0
  responsiveMeasured: true
  stylesheetsBlocked: false
  semanticRampDeclared: false
---

# Design System Inspired by Rachel Chen

## 1. Visual Theme & Atmosphere

Rachel Chen's design system embodies a clean, minimalist aesthetic that prioritizes clarity and intentional spacing. The visual language is grounded in a warm, approachable primary accent (`{colors.primary}` — `#E65F2E`) that punctuates an otherwise neutral canvas of white and deep ink tones. The typography system employs a mix of serif (Libre Baskerville) and sans-serif typefaces (Arial, twkLausanne) to create hierarchy without visual noise. The overall impression is professional yet human—a portfolio site that reflects the designer's philosophy of "building for fun" through precise, purposeful visual decisions. Generous whitespace and sharp corners (no rounded corners on interactive elements except buttons) reinforce a contemporary, refined aesthetic.

**Key Characteristics**

- Warm primary accent (`#E65F2E`) used sparingly for CTAs and navigation emphasis
- Clean white canvas with deep ink typography (`#32404F`) for text
- Serif display typeface paired with sans-serif body for typographic contrast
- Minimal use of shadows; depth achieved through color blocking rather than elevation
- Sharp component corners except on pill-shaped buttons (`9999px` radius)
- Generous whitespace and consistent spacing intervals
- No semantic color ramp (error/success/warning) in the measured system
- Responsive single-column to multi-column layouts without menu collapse

---

## 2. Color Palette & Roles

### Primary
- **Primary / Brand** (`{colors.primary}` — `#E65F2E`): Active CTAs, brand accent, navigation highlights, and emphasis on call-to-action elements. Used as the primary interactive colour and hero accent.

### Neutral Scale
- **Canvas** (`{colors.canvas}` — `#FFFFFF`): Default page background and label/text colour on brand-coloured surfaces (primary CTA labels).
- **Ink** (`{colors.ink}` — `#32404F`): Primary text colour for headings, body copy, and general content. Foundational text layer.

---

## 3. Typography Rules

### Font Family

**Primary:** Libre Baskerville (serif)  
Fallback: `'Libre Baskerville', Georgia, serif`

**Secondary:** twkLausanne (sans-serif)  
Fallback: `'twkLausanne', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`

**Tertiary:** Arial (sans-serif)  
Fallback: `Arial, sans-serif`

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|---|---|
| Display | Libre Baskerville | 64px | 400 | 1.25 | -1.92px | Hero heading, largest scale |
| Heading MD | Libre Baskerville | 36px | 400 | 1.15 | -0.72px | Major section headings |
| Heading SM | Libre Baskerville | 28px | 400 | 1.2 | -0.56px | Secondary headings |
| Heading XS | Libre Baskerville | 18px | 400 | 1.5 | -0.36px | Tertiary headings |
| Body SM | twkLausanne | 15px | 400 | 1.5 | 0px | General body text |
| Body SM (Arial) | Arial | 15px | 400 | 1.5 | 0px | Fallback body text |
| Button SM | twkLausanne | 15px | 400 | 1 | 0px | Small button labels, text-transform: capitalize |
| Button MD | Arial | 16px | 400 | 1.5 | 0px | Medium button labels |
| Navigation | Arial | 15px | 400 | 1 | 0px | Nav links and navigation items |

### Principles

- **Serif + Sans Contrast**: Display and headings use Libre Baskerville (serif) for elegance; body and UI text use twkLausanne or Arial (sans-serif) for clarity.
- **Negative Letter Spacing**: Display and heading sizes employ tighter letter-spacing (negative values) to create visual impact and reduce perceived width at large scales.
- **Line Height Breathing**: Body text uses 1.5 line-height for comfort; headings tighten to 1.15–1.25 to maintain visual cohesion.
- **Weight Consistency**: All measured roles use weight 400 (regular); no bold or heavier weights are deployed in the core system.
- **Button Capitalization**: Small button text applies `text-transform: capitalize` to enforce consistent labeling.

---

## 4. Component Stylings

### Buttons

**Primary Button**
- Background: `{colors.primary}` (`#E65F2E`)
- Text Color: `{colors.canvas}` (`#FFFFFF`)
- Padding: `4px 6px`
- Font Size: `15px` (twkLausanne)
- Font Weight: `400`
- Line Height: `15px`
- Border Radius: `9999px` (pill-shaped)
- Border: none
- Box Shadow: none

**Text Button**
- Background: transparent
- Text Color: `{colors.ink}` with 40% opacity (`rgba(50, 64, 79, 0.4)`)
- Padding: `0px`
- Font Size: `16px` (Arial)
- Font Weight: `400`
- Line Height: `24px`
- Border Radius: `9999px`
- Border: none
- Box Shadow: none

**Text Button Small**
- Background: transparent
- Text Color: `{colors.ink}` with 40% opacity
- Padding: `0px`
- Font Size: `15px` (Arial)
- Font Weight: `400`
- Line Height: `22.5px`
- Border Radius: `0px` (sharp)
- Border: none
- Box Shadow: none

**Button Hover State**: Text colour transitions to `{colors.primary}` on hover; opacity and background may shift per context (see interaction states in Known Gaps).

### Navigation

**Navigation Link (Default)**
- Background: transparent
- Text Color: `{colors.ink}` (`#32404F`)
- Font Size: `16px` (Arial)
- Font Weight: `400`
- Line Height: `24px`
- Border Radius: `0px`
- Border: none
- Box Shadow: none
- Height: `96px` (desktop)

**Navigation Link (Small)**
- Background: transparent
- Text Color: `{colors.ink}`
- Font Size: `16px` (Arial)
- Font Weight: `400`
- Line Height: `24px`
- Border Radius: `0px`
- Border: none
- Box Shadow: none
- Height: `42px` (mobile/compact)

**Navigation Hover State**: Text colour transitions to `{colors.primary}` on hover.

### Links

**Link (Default)**
- Background: transparent
- Text Color: `{colors.ink}` (`#32404F`)
- Font Size: `15px` (twkLausanne)
- Font Weight: `400`
- Line Height: `22.5px`
- Border Radius: `0px`
- Border: none
- Box Shadow: none

**Link (Secondary)**
- Background: transparent
- Text Color: `{colors.ink}` with 45% opacity
- Font Size: `15px` (Arial)
- Font Weight: `400`
- Line Height: `22.5px`
- Border Radius: `0px`
- Border: none
- Box Shadow: none

**Link Hover State**: Text colour transitions to `{colors.primary}`.

### Footer

**Footer Container**
- Background: transparent
- Text Color: `{colors.ink}` (`#32404F`)
- Font Size: `16px` (Arial)
- Font Weight: `400`
- Line Height: `24px`
- Padding: `{spacing.lg}` (24px) top and bottom
- Border Radius: `0px`
- Border: none
- Box Shadow: none

---

## 5. Layout Principles

### Spacing System

Base unit: `{spacing.xs}` = `8px`

**Scale:**
- `{spacing.xxs}` = `4px` — Micro spacing, tight intra-component gaps
- `{spacing.xs}` = `8px` — Tight spacing between small elements
- `{spacing.sm}` = `12px` — Small padding, compact sections
- `{spacing.md}` = `16px` — Standard padding, default body inset
- `{spacing.lg}` = `24px` — Medium spacing, section breaks
- `{spacing.xl}` = `32px` — Large spacing between major components
- `{spacing.xxl}` = `40px` — Extra-large spacing for section separation
- `{spacing.xxxl}` = `48px` — Major content separation
- `{spacing.section}` = `56px` — Full-height section padding
- `{spacing.band}` = `64px` — Hero band and large sectional gaps

**Usage Context:**
- `{spacing.md}` (`16px`) is the default body padding and intra-component spacing.
- `{spacing.lg}` to `{spacing.band}` scale vertically to separate major content zones.
- Horizontal padding remains consistent at `{spacing.md}` across responsive breakpoints (see responsive table).

### Grid & Container

**Max Width:**
- Desktop (1280px viewport): `816px` content column
- Desktop (1440px viewport): `923px` content column
- Tablet (768px viewport): `736px` content column
- Mobile (375px viewport): `343px` content column

**Column Strategy:**
- **Mobile (375px)**: 1 column, single-stack layout
- **Tablet (768px–1024px)**: 2 columns, side-by-side blocks
- **Desktop (1280px+)**: 3 columns, multi-block grids

**Section Patterns:**
- Full-width hero sections with centered content
- Multi-column project cards/portfolio grids at desktop
- Stacked single-column layouts on mobile
- Consistent horizontal padding maintained across all breakpoints

### Whitespace Philosophy

The design system prioritizes breathing room and visual clarity through abundant whitespace. Sections are separated by generous vertical spacing (`{spacing.band}` to `{spacing.section}`), and content maintains consistent intra-padding (`{spacing.md}`). This minimalist approach lets typography and sparse accent colour (`{colors.primary}`) guide the eye without visual clutter.

### Border Radius Scale

- `{rounded.none}` = `0px` — Default for all components except buttons; sharp, contemporary corners
- `{rounded.full}` = `9999px` — Pill-shaped buttons and select interactive elements

**Component-Specific Radius:**
- Buttons: `{rounded.full}` (`9999px`)
- Images: `{rounded.none}` (`0px`)
- Text buttons, links, navigation: `{rounded.none}` (`0px`)

---

## 6. Depth & Elevation

**Shadow Philosophy:**

The extracted design system employs **color blocking** as its primary depth strategy rather than layered shadows. Elevation is suggested through surface colour changes and strategic use of background hues, not through drop shadows or complex shadow stacks. The site shows no measurable shadow data across measured pages, indicating a deliberately flat, modern aesthetic.

**Interaction Opacity Levels:**

- **33%** (`0.33`) — Subtle disabled or background layer opacity
- **56%** (`0.56`) — Secondary text or hover state opacity
- **58%** (`0.58`) — Muted interactive element opacity
- **89%** (`0.89`) — Nearly opaque, slightly softened elements

---

## 7. Do's and Don'ts

### Do

- Use `{colors.primary}` (`#E65F2E`) sparingly for primary CTAs, active navigation states, and brand emphasis—it is the primary interactive signal.
- Maintain generous whitespace (`{spacing.section}` and above) between major content sections to avoid visual fatigue.
- Apply negative letter-spacing to display and heading sizes (36px and above) to reinforce visual hierarchy and elegance.
- Stack sections vertically on mobile; shift to multi-column layouts at `768px` breakpoint and above.
- Use serif (Libre Baskerville) for headlines and display text; reserve sans-serif (Arial, twkLausanne) for body and UI.
- Keep component corners sharp (`{rounded.none}`) except on pill-shaped buttons (`{rounded.full}`).
- Scale button padding and font sizes precisely as specified per component variant.
- Prioritize text clarity by using `{colors.ink}` (`#32404F`) at full opacity for primary content.

### Don't

- Avoid introducing drop shadows or layered elevation treatments; use color blocking and opacity shifts instead.
- Do not round corners on non-button elements; maintain the sharp, contemporary aesthetic.
- Never use heavy font weights (700+); the system relies on weight 400 for consistent refinement.
- Avoid creating semantic status colours (error red, success green, warning yellow); the site does not deploy these roles.
- Do not reduce padding below `{spacing.sm}` (`12px`) in component interiors; respect the spacing scale.
- Avoid introducing new accent colours; `{colors.primary}` is the sole interactive hue.
- Do not collapse navigation links into a hamburger menu below the measured viewport thresholds; nav links remain visible across all sizes in this system.
- Avoid mixing font families within a single component (e.g., don't mix Libre Baskerville and Arial in a heading).

---

## 8. Responsive Behavior

### Breakpoints

| Viewport | Content Width | Grid Columns | Nav Links Visible | Menu Toggle | Largest Heading Size | Body Font Size | Section Padding X |
|----------|---------------|--------------|-------------------|-------------|----------------------|-----------------|-------------------|
| 375px | 343px | 1 | 4 | Yes | 40px | 16px | 0px |
| 768px | 736px | 2 | 4 | Yes | 40px | 16px | 0px |
| 1024px | 992px | 2 | 4 | Yes | 40px | 16px | 0px |
| 1280px | 816px | 3 | 4 | Yes | 64px | 16px | 0px |
| 1440px | 923px | 3 | 4 | Yes | 64px | 16px | 0px |

**Key Transitions:**
- **375px → 768px**: Layout shifts from 1-column to 2-column grid; content width increases from 343px to 736px.
- **1024px → 1280px**: Grid expands to 3 columns; display heading increases from 40px to 64px; content column width decreases to 816px (centered within viewport).
- **1280px → 1440px**: Content column expands to 923px; layout remains 3-column.

### Touch Targets

The extraction does not provide explicit minimum touch target sizes. Based on measured button dimensions (`23px` height minimum), infer:
- **Minimum touch target height**: `24px` (matches `{spacing.lg}` / `16px` base + padding)
- **Minimum interactive element spacing**: `{spacing.sm}` (`12px`) between adjacent targets
- **Navigation links**: `42px` height on small screens, `96px` height on desktop (measured from token data)

### Collapsing Strategy

- **Mobile (375px)**: Single-column stacked layout; content column centered at `343px` wide.
- **Tablet (768px–1024px)**: Two-column grid for portfolio/project cards; navigation remains fully visible (no menu collapse).
- **Desktop (1280px+)**: Three-column grid; display typography scales to 64px; content column centers within viewport.
- **Navigation**: Menu toggle remains visible across all breakpoints but nav links never hide; this is a persistent full-width nav system.
- **Horizontal padding**: Remains `0px` section-level padding throughout all breakpoints (content width is managed by container max-width, not section padding).

---

## 9. Agent Prompt Guide

### Quick Color Reference

- **Primary CTA / Brand Accent**: Primary (`#E65F2E`)
- **Page Background / Canvas**: Canvas (`#FFFFFF`)
- **Heading & Body Text**: Ink (`#32404F`)
- **Secondary Text**: Ink at 45% opacity (`rgba(50, 64, 79, 0.45)`)
- **Disabled / Muted Interactive**: Ink at 40% opacity (`rgba(50, 64, 79, 0.4)`)

### Iteration Guide

1. **Start with `{colors.primary}` for all interactive states** — primary CTAs, active navigation, link hovers, and emphasis elements use `#E65F2E`.

2. **Apply Libre Baskerville to all display and heading sizes** (28px and above); use Arial or twkLausanne for body and UI text.

3. **Enforce negative letter-spacing on display (−1.92px) and all headings** (down to −0.36px on smallest headings) to maintain visual hierarchy.

4. **Use `{rounded.full}` (9999px) only on primary buttons**; all other components (text buttons, links, nav, sections) remain `0px` radius.

5. **Maintain generous spacing (`{spacing.band}` / 64px between sections, `{spacing.md}` / 16px intra-component)** to preserve the minimalist aesthetic.

6. **Never introduce shadows** — manage depth through background colour shifts and opacity adjustments only.

7. **Scale column layout from 1 (mobile) → 2 (tablet) → 3 (desktop)** at the measured viewport thresholds (375px → 768px → 1280px).

8. **Increase display heading size from 40px to 64px only at 1280px+ breakpoint**; keep body text and other sizes consistent across all widths.

9. **Respect button padding and font size specifications exactly** — primary buttons are `15px` font, `4px 6px` padding with `9999px` radius; text buttons are `0px` padding and `0px` radius.

10. **Test navigation at all breakpoints** — menu toggle remains visible but nav links never hide; this is a full-width system with no hamburger collapse.

---

## 10. Known Gaps

- **No semantic status colour ramp**: The extraction found no error, success, warning, or info colours. The site does not declare these roles in CSS or markup; do not invent them.

- **No gradient or decorative meshes**: The token set contains only solid colours. No background gradients, mesh overlays, or decorative backgrounds were measured.

- **No explicit hover/active/focus/disabled state definitions**: While the extraction lists generic hover rules (e.g., colour transitions, opacity shifts), specific state behavior (e.g., "button active state is darker") is not comprehensively mapped. Use the interaction rules provided, but expect gaps for complex state machines.

- **No shadow data**: The elevation section lists opacity levels but no box-shadow values were extracted. The system appears to use colour blocking instead; confirm this with no shadows in production.

- **No dark mode**: The extraction was performed on a light-themed site. No dark-mode theme data or CSS variables for alternate colour schemes were captured.

- **Limited component coverage**: Only buttons, navigation, links, and footer were measured at scale. Card components, modals, dropdowns, tabs, and other patterns may not be fully specified in this extraction—refer to Known Gaps for unobserved components.

- **Authentication surfaces not visited**: 6 pages of the public site were analysed. Any UI behind login, paywalls, or restricted areas is not represented in this token set.

- **Font fallback stacks**: Only primary font names (Libre Baskerville, twkLausanne, Arial) were recorded. Exact fallback family chains may differ from recommended stacks—verify in live CSS.

- **Z-index values partially listed**: Z-index data (`dropdown: 20, 40, 50; modal: 9999`) is sparse and may not cover all stacking contexts; use as a reference but fill gaps per project needs.

- **Interaction opacity precision**: Opacity levels (`33%, 56%, 58%, 89%`) are listed but their exact mapping to component states is not comprehensive. Additional hover, disabled, and active opacity shifts may exist beyond those extracted.