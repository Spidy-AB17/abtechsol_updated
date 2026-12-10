// Shared drawing helpers for the illustrated sky-blue city panoramas (StatsBand, FinalCTA).
// Everything is seeded so the city is identical on every visit, and built as a few long paths to keep the DOM small.

/** Round to one decimal so path strings stay short. */
export const f = (v: number) => Math.round(v * 10) / 10;

/** Park-Miller PRNG. */
export const rand = (seed: number) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export type Cap = 'flat' | 'setback' | 'pitched' | 'mast' | 'spire';
export type Box = { x: number; w: number; top: number };

/** One tower silhouette from `top` down to `base`. */
export const towerPath = (x: number, w: number, top: number, base: number, cap: Cap) => {
  const body =
    cap === 'setback'
      ? `M${f(x)} ${base}V${f(top + 18)}H${f(x + w * 0.16)}V${f(top)}H${f(x + w * 0.84)}V${f(top + 18)}H${f(x + w)}V${base}Z`
      : cap === 'pitched'
        ? `M${f(x)} ${base}V${f(top + 10)}L${f(x + w / 2)} ${f(top - 8)}L${f(x + w)} ${f(top + 10)}V${base}Z`
        : `M${f(x)} ${base}V${f(top)}H${f(x + w)}V${base}Z`;
  const c = x + w / 2;
  if (cap === 'mast') return `${body}M${f(c - 1.2)} ${f(top)}V${f(top - 34)}h2.4V${f(top)}Z`;
  if (cap === 'spire') return `${body}M${f(c - 7)} ${f(top)}L${f(c)} ${f(top - 48)}L${f(c + 7)} ${f(top)}Z`;
  return body;
};

/**
 * A seeded row of towers between x0 and x1 standing on `base` (drawn `sink` units further down so parallax never shows a gap).
 * Heights roll along the row so towers cluster into districts instead of a flat comb. `skip` keeps ranges clear (a river, a sun).
 */
export function towerRow(o: {
  seed: number;
  base: number;
  w: [number, number];
  h: [number, number];
  x0?: number;
  x1?: number;
  sink?: number;
  skip?: [number, number][];
}) {
  const r = rand(o.seed);
  const { base, x0 = -24, x1 = 1624, sink = 40 } = o;
  const boxes: Box[] = [];
  let d = '';
  for (let x = x0; x < x1; ) {
    const w = o.w[0] + r() * (o.w[1] - o.w[0]);
    const roll = 0.4 + 0.6 * Math.sin(x / 170 + o.seed) ** 2;
    const top = base - (o.h[0] + (o.h[1] - o.h[0]) * r() * roll);
    const k = r();
    const cap: Cap = k > 0.9 ? 'pitched' : k > 0.76 ? 'setback' : k > 0.68 ? 'mast' : 'flat';
    if (!o.skip?.some(([a, b]) => x + w > a && x < b)) {
      boxes.push({ x, w, top: cap === 'flat' || cap === 'mast' ? top : top + 18 });
      d += towerPath(x, w, top, base + sink, cap);
    }
    x += w + r() * 4;
  }
  return { d, boxes };
}

/** Sparse lit windows inside tower boxes as one path, plus a handful picked out to twinkle. */
export function windowLights(boxes: Box[], base: number, seed: number, p: number, every = 17) {
  const r = rand(seed);
  let d = '';
  const twinkle: { x: number; y: number }[] = [];
  let n = 0;
  for (const b of boxes)
    for (let y = b.top + 9; y < base - 10; y += 11)
      for (let x = b.x + 4; x < b.x + b.w - 6; x += 8)
        if (r() < p) {
          if (++n % every === 0) twinkle.push({ x: f(x), y: f(y) });
          else d += `M${f(x)} ${f(y)}h3v4.5h-3z`;
        }
  return { d, twinkle };
}

/** Thin strips on the side of each tower that faces the sun, as one path (cheap rim light). */
export const litEdges = (boxes: Box[], sunX: number, base: number, w = 2) =>
  boxes.map((b) => `M${f(b.x + b.w / 2 < sunX ? b.x + b.w - w : b.x)} ${f(b.top)}h${w}V${base}h${-w}Z`).join('');

// Cell size of the near-tower window <pattern> both scenes define (width 11, height 15).
const WIN_W = 11;
const WIN_H = 15;

/** Warm lit windows snapped to the 11x15 window pattern grid, as one path. */
export function gridLights(boxes: Box[], bottom: number, seed: number, p: number) {
  const r = rand(seed);
  let d = '';
  for (const b of boxes)
    for (let y = Math.ceil((b.top + 24) / WIN_H) * WIN_H + 4; y < bottom; y += WIN_H)
      for (let x = Math.ceil((b.x + 6) / WIN_W) * WIN_W + 3; x < b.x + b.w - 10; x += WIN_W) if (r() < p) d += `M${x} ${y}h5v8h-5z`;
  return d;
}
