# AB TechSol design system

Light, editorial, airy. White pages, navy ink, one blue accent. Reference implementation:
`src/components/views/InternshipsView.tsx`. Shared pieces live in `src/components/common/ui.tsx`. Use them; don't re-create them.

## Foundations
- **Font:** Outfit everywhere (already global via `font-sans` / `font-display`). Use `font-mono` only for real code snippets.
- **Colour:**
  - Ink (headings, strong text): `#0B1A33` (`ink` helper).
  - Body text: `text-slate-600` (`body` helper). Muted text: `slate-500`.
  - Accent: `#0A84FF`, for large text, icons, dots and dashes only.
  - Small accent text: `#0066D6`.
  - Button fills: `#0070E0`, hover `#005FC0`, so white text passes WCAG AA.
  - Never put white small text on `#0A84FF`.
- **Backgrounds:**
  - Default page: white.
  - Alternate bands: `sectionAlt` (`#F6F9FD`).
  - Highlight panels: `tintPanel` (soft blue gradient).
  - No dark sections, no dark hero.
  - The one saturated block allowed is a blue gradient CTA card (`from-[#0A84FF] to-[#0057C2]`, white text).
- **Dark mode:** light is the default. Keep `dark:` variants on surfaces and text so the toggle still works, but design for light.

## Type
- **Hero / display:**
  - `DisplayTitle`: `font-light`, `tracking-[-0.055em]`, `leading-[1]`, with one bold blue phrase (the `accent` prop).
  - Hero sizes: `text-[2.9rem] sm:text-[4rem] lg:text-[4.6rem]`.
- **Section titles:**
  - `BraceTitle`: `{ OUR SERVICES }` in uppercase bold, with blue braces and the key word in blue.
  - Optional strapline (`sub`) in tiny uppercase, built from `Sep` and `Hi` (for example `6 SERVICES | 1 TEAM — HI(SHIP FAST) | INDIA & GLOBAL`).
- **Big statement headlines** (a section that is one statement): `font-bold`, `tracking-[-0.045em]`, `leading-[1.02]`, one blue word.
- **Eyebrows:** `Eyebrow` with words, giving `LEARN • BUILD • SHIP` (uppercase, `tracking-[0.32em]`, blue dots). Replace old mono/cyan eyebrows with this.
- **Card titles:** `font-display font-semibold`, 17–20px, ink. Avoid `font-extrabold`/`font-black` everywhere.
- **Body copy:** 14–18px, `leading-relaxed`. No mono labels (old `font-mono text-xs uppercase` labels become `text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500`).

## Components
- **Buttons:**
  - Primary: `btnPrimary` (pill, `#0070E0`). Secondary: `btnOutline` (pill, blue outline).
  - One primary per group.
  - Arrow icon (`ArrowRight w-4 h-4`) on forward actions.
- **Cards:**
  - `card` (white, `rounded-[24px]`, soft navy shadow, hairline border), plus `hoverLift` when clickable.
  - Inside a card, top to bottom: icon tile (`rounded-2xl` tinted, or `IconCircle`), title, `AccentDash`, text, meta list (lucide icon + 13px text), actions.
- **Icons:**
  - lucide only.
  - Outlined blue circles (`IconCircle`) for feature lists.
  - Two-line labels via `IconLabel`: dark top line, blue bottom line.
- **Stats:** uppercase two-line label above a solid `#0070E0` box with white number (`rounded-xl px-4 py-1.5 font-semibold text-2xl`), inside a `tintPanel` with vertical hairline separators.
- **Chips/tags:** `rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 text-slate-600`.
- **Inputs:** `rounded-xl` with a slate-300 border and blue focus ring. Keep the existing `inputClass` from `common/Form.tsx`.
- **FAQ:** `details` cards, with a `Plus` icon in a 32px circle that rotates 45° when open.
- **Decoration:**
  - `DotGrid` (masked), soft blue radial glows at low opacity, faint line grid.
  - No neon, no heavy gradients on text, no glassy dark panels.

## Layout & motion
- **Spacing:** container `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`; sections `py-24 lg:py-28`; the hero clears the fixed 80px nav (`pt-28 lg:pt-36`).
- **Grids** collapse to one column on phones. Use `grid-cols-1` explicitly so long words can't widen the grid. No horizontal page overflow at 360px.
- **Motion:**
  - Wrap section headings and cards in `Reveal` (spring, no bounce, once).
  - Press feedback: `active:scale-[0.97]`.
  - The root `MotionConfig reducedMotion="user"` handles reduced motion.
  - No looping decorative animation.
- **Accessibility:** keep every `aria-*`, label, focus style and semantic element. Contrast ≥ 4.5:1 for text under 18px.
