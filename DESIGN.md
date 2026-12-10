# AB TechSol design system

Light, editorial, airy, in the spirit of dheecodinglab.com but in sky blue. White pages, navy ink, one sky accent, a dark navy footer. Reference implementation:
`src/components/views/InternshipsView.tsx`. Shared pieces live in `src/components/common/ui.tsx`. Use them; don't re-create them.

## Foundations
- **Font:** Outfit everywhere (already global via `font-sans` / `font-display`). Use `font-mono` only for real code snippets.
- **Colour:** sky blue. Every shade was checked for WCAG contrast on white.
  - Ink (headings, strong text): `#0B1A33` (`ink` helper).
  - Body text: `text-slate-600` (`body` helper). Muted text: `slate-500`.
  - Sky, decoration only (hairlines, dots, dashes, progress bars): `#0EA5E9`.
  - Accent for large text (≥24px) and icons: `#0596D9` (3.3:1).
  - Small accent text, links and button fills: `#027DBC` (4.5:1). Button hover: `#0369A1`.
  - Tints: `#F0F9FF` and `#F5FBFF` for surfaces, `#E0F2FE` and `#BAE6FD` for borders.
  - On the navy footer, headings and accents are `#38BDF8`.
  - Never put white small text on `#0EA5E9` or `#0596D9`.
- **Backgrounds:**
  - Default page: white.
  - Alternate bands: `sectionAlt`.
  - Highlight panels: `tintPanel` (soft sky gradient), often with a `Skyline` drawing along the bottom.
  - No dark sections, except the footer (navy `#07111F`).
  - The one saturated block allowed is a sky gradient CTA card (`from-[#0EA5E9] to-[#0369A1]`, white text).
- **Light only.** The site has no dark mode (owner's decision). Never add `dark:` classes or a theme toggle.

## Type
- **Hero / display:**
  - `DisplayTitle`: `font-light`, `tracking-[-0.055em]`, `leading-[1]`, with one bold blue phrase (the `accent` prop).
  - Hero sizes: `text-[2.9rem] sm:text-[4rem] lg:text-[4.6rem]`.
- **Section titles:**
  - `BraceTitle`: `{ OUR SERVICES }` in uppercase bold, with sky braces and the key word in sky.
  - `LinedTitle`: `PRO|GRAMS` with the first part in sky and hairlines on both sides, for a section's main list.
  - Optional strapline (`sub`) in tiny uppercase, built from `Sep` and `Hi` (for example `6 SERVICES | 1 TEAM — HI(SHIP FAST) | INDIA & GLOBAL`).
- **Big statement headlines** (a section that is one statement): `font-bold`, `tracking-[-0.045em]`, `leading-[1.02]`, one blue word.
- **Eyebrows:** `Eyebrow` with words, giving `LEARN • BUILD • SHIP` (uppercase, `tracking-[0.32em]`, blue dots). Replace old mono/cyan eyebrows with this.
- **Card titles:** `font-display font-semibold`, 17–20px, ink. Avoid `font-extrabold`/`font-black` everywhere.
- **Body copy:** 14–18px, `leading-relaxed`. No mono labels (old `font-mono text-xs uppercase` labels become `text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500`).

## Components
- **Buttons:**
  - Primary: `btnPrimary` (pill, `#027DBC`). Secondary: `btnOutline` (pill, sky outline).
  - One primary per group.
  - Arrow icon (`ArrowRight w-4 h-4`) on forward actions.
- **Cards:**
  - `card` (white, `rounded-[24px]`, soft navy shadow, hairline border), plus `hoverLift` when clickable.
  - Inside a card, top to bottom: icon tile (`rounded-2xl` tinted, or `IconCircle`), title, `AccentDash`, text, meta list (lucide icon + 13px text), actions.
- **Icons:**
  - lucide only.
  - Outlined blue circles (`IconCircle`) for feature lists.
  - Two-line labels via `IconLabel`: dark top line, blue bottom line.
- **Stats:** `StatBox` (uppercase two-line label above a solid `#027DBC` box with a white number), inside a `tintPanel` with vertical hairline separators. Only use numbers that are true; derive them from `src/data` where possible.
- **Carousels:** `Carousel` (scroll-snap row with round sky arrow buttons and a progress bar). The arrows appear only when the row overflows. Use it for card rows that can grow: programs, projects, testimonials, blog posts.
- **Skyline:** a decorative line-art city drawn along the bottom of bands and CTAs (`text-[#BAE6FD]` or `#7DD3FC`).
- **Chips/tags:** `rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 text-slate-600`.
- **Inputs:** `rounded-xl` with a slate-300 border and blue focus ring. Keep the existing `inputClass` from `common/Form.tsx`.
- **FAQ:** `details` cards, with a `Plus` icon in a 32px circle that rotates 45° when open.
- **Decoration:**
  - `DotGrid` (masked), soft blue radial glows at low opacity, faint line grid.
  - No neon, no heavy gradients on text, no glassy dark panels.

## Layout & motion
- **Spacing:** container `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`; sections `py-24 lg:py-28`; the hero clears the fixed 80px nav (`pt-28 lg:pt-36`).
- **Grids** collapse to one column on phones. Use `grid-cols-1` explicitly so long words can't widen the grid. No horizontal page overflow at 360px.
- **Motion (Dhee-like, but our own):**
  - Wrap section headings and cards in `Reveal` (spring, no bounce, once). Stagger card grids with `delay={i * 0.06}`.
  - Built into the kit, free to use: `BraceTitle` braces slide in, `LinedTitle` hairlines grow, `StatBox`/`CountUp` numbers count up, `Skyline` buildings rise.
  - Home sections (everything after the hero) sit in `SheetRise`: scroll-linked, each rises 72px, unfades from 0.55 and opens a rounded 9% top clip, as on Dhee. Plain `div` under reduced motion.
  - Hover: cards lift 12px over 500ms (`hoverLift`, Dhee's timing); buttons lift 1px; desktop nav links grow an underline.
  - Hero journey (Dhee's image animation, all original SVG in `src/components/home/hero/`): a 12-step intern journey (Confused → Discover AB TechSol → Counselling → Learn Skills → Practice Coding → Build Projects → Clarify Doubts → Communication → Apply for Jobs → Face Interviews → Get Hired → Build a Career). The lead is a girl in a sky hoodie with a swinging high ponytail (front, back and side views in `Person.tsx`). Each step is a full illustrated scene that crossfades in over 900ms while settling from a 1.06 zoom over 5s; props then pop, draw or type in. Branding inside the art is AB TechSol only. Auto-advances every 4.8s until the visitor picks a step; the stage tag slides in from the right; the mini walker and progress line share a 900ms `cubic-bezier(.22,.8,.3,1)`. Desktop shows no caption (screen readers get a live sr-only line); phones show the caption under the scene. Under reduced motion: no auto-advance, no zoom or loops, short crossfades only.
  - Closing banner: headline lines slide up out of a mask, sky words glow, the sun rises behind the skyline.
  - A logo/tech marquee may loop, but it must pause on hover and stop under reduced motion.
  - Press feedback: `active:scale-[0.97]`.
  - The root `MotionConfig reducedMotion="user"` handles reduced motion; CSS loops use `motion-safe:`.
  - Loops allowed only as Dhee uses them: the desktop motto bounce, the walker bob, the Internships nav ping, small in-scene life in the hero (ponytail sway, typing hands, steam, floating bubbles), the launch-day panorama (rays, birds, window and water twinkles, pulsing arrow ring) and the closing banner's rising particles. Panorama and particle loops run only while on screen; all loops stop under reduced motion. Nothing else loops.
  - Launch-day panorama (after the hero, `StatsBand` + `LaunchScene`): sunrise city in three layers with a river, and a rooftop of six people seen from behind; scroll parallax per layer. Closing banner (`FinalCTA`): the same city style around a tall back-lit tower whose sun glow rises on view, with particles drifting up; its street band is the footer navy so the two meet cleanly. Both cities share `cityArt.ts`.
- **Accessibility:** keep every `aria-*`, label, focus style and semantic element. Contrast ≥ 4.5:1 for text under 18px.
