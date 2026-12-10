import React, { useRef } from 'react';
import { motion, MotionValue, useInView, useTransform } from 'motion/react';
import { f, gridLights, litEdges, towerPath, towerRow, windowLights, type Cap } from './cityArt';

/*
 * Original sunrise panorama for the StatsBand: a city at blue hour seen from a rooftop terrace,
 * six friends at the glass railing watching the sun come up. Scene units: x 0..1600, ground line ~600,
 * sky drawn up to -700 so phones (which show a taller slice) still get sky above the copy.
 */

const SUN = { x: 870, y: 440 };
const RIM = '#BAE6FD';
const RIM_FILL = 'url(#ls-rim)';
const HAIR = '#081426';

const far = towerRow({ seed: 7, base: 452, w: [14, 42], h: [40, 165], skip: [[836, 904]] });
const mid = towerRow({ seed: 21, base: 492, w: [26, 62], h: [70, 250], skip: [[740, 950]] });
const midLights = windowLights(mid.boxes, 492, 5, 0.14);
const midEdges = litEdges(mid.boxes, SUN.x, 492);
const low = towerRow({ seed: 33, base: 562, w: [30, 70], h: [24, 66], skip: [[720, 1000]], sink: 160 });
const lowLights = windowLights(low.boxes, 562, 9, 0.2, 9);

const near: { x: number; w: number; top: number; cap: Cap }[] = [
  { x: -12, w: 104, top: 170, cap: 'flat' },
  { x: 98, w: 70, top: 256, cap: 'mast' },
  { x: 178, w: 98, top: 212, cap: 'setback' },
  { x: 292, w: 60, top: 334, cap: 'flat' },
  { x: 1492, w: 50, top: 300, cap: 'flat' },
  { x: 1540, w: 110, top: 96, cap: 'setback' },
];
const nearLit = gridLights(near, 600, 3, 0.05);

// Sun rays: 18 wedges in opposite pairs, so the group's bounding box is centred on the sun and it rotates in place.
const rays = Array.from({ length: 18 }, (_, i) => {
  const a = ((i * 20 + 6) * Math.PI) / 180;
  const hw = [0.035, 0.016, 0.05, 0.024, 0.012, 0.042, 0.02, 0.03, 0.014][i % 9];
  return `M0 0L${f(Math.cos(a - hw) * 980)} ${f(Math.sin(a - hw) * 980)}L${f(Math.cos(a + hw) * 980)} ${f(Math.sin(a + hw) * 980)}Z`;
}).join('');

const RIVER =
  'M845 450C820 462 795 470 779 478C755 490 733 498 731 510C729 525 733 538 742 548C758 566 785 580 808 590C830 602 845 615 855 630L1045 630C1010 612 980 600 952 590C905 575 860 565 838 548C820 535 800 524 799 510C798 497 815 486 831 478C850 468 870 460 885 450Z';
// Glints scattered around the sun's reflection column; the river clip keeps only the ones on water.
const shimmer = Array.from({ length: 34 }, (_, i) => {
  const y = 454 + i * 5;
  const spread = 10 + i * 2.2;
  const w = 3 + ((i * 7) % 6) * (1.5 + i * 0.12);
  return [f(870 + (((i * 37) % 21) / 10 - 1) * spread - w / 2), y, f(w)];
});

type Person = {
  x: number; y: number; s: number; b: number; fem?: boolean; hair: 'pony' | 'long' | 'bun' | 'short' | 'quiff' | 'crop'; tone: string;
  skirt?: boolean; point?: boolean; hug?: number; pack?: boolean; bag?: boolean;
};
// Back to front. Three women (ponytail, long hair, bun) and three men of different heights and builds.
const people: Person[] = [
  { x: 1214, y: 576, s: 0.93, b: 26, fem: true, hair: 'bun', tone: '#16324F', bag: true },
  { x: 1080, y: 578, s: 0.96, b: 27, fem: true, hair: 'pony', tone: '#12294A', point: true },
  { x: 1348, y: 579, s: 0.98, b: 28, fem: true, hair: 'long', tone: '#16324F', skirt: true },
  { x: 1280, y: 582, s: 1.0, b: 33, hair: 'short', tone: '#0F223D', hug: 68, pack: true },
  { x: 1146, y: 584, s: 1.05, b: 37, hair: 'quiff', tone: '#0B1A33' },
  { x: 1416, y: 585, s: 1.08, b: 30, hair: 'crop', tone: '#12294A' },
];

/** Tapered arm hanging from the shoulder joint at (0,0), with a small hand. */
const armPath = (w: number, len: number) =>
  `M${-w / 2} 0C${-w / 2} ${f(-w * 0.7)} ${w / 2} ${f(-w * 0.7)} ${w / 2} 0L${f(w * 0.36)} ${f(len * 0.55)}L${f(w * 0.3)} ${len - 6}C${f(w * 0.5)} ${len + 3} ${f(-w * 0.5)} ${len + 3} ${f(-w * 0.3)} ${len - 6}L${f(-w * 0.42)} ${f(len * 0.55)}Z`;

/** A person seen from behind. `rim` draws a sky-coloured copy offset towards the sun that fades below the shoulders: rim light. */
const Figure: React.FC<{ p: Person; rim?: boolean }> = ({ p, rim }) => {
  const { b, fem } = p;
  const hip = fem ? b * 0.98 : b * 0.76;
  const waist = fem ? b * 0.7 : b * 0.8;
  const arm = fem ? 9.5 : 12;
  const len = fem ? 86 : 94;
  const hairFill = rim ? RIM_FILL : HAIR;
  const sx = b - arm / 2 + 1;
  const leftTurn = p.point ? 132 : p.hug ? 86 : 6;
  return (
    <g transform={`translate(${rim ? p.x - 2.2 : p.x} ${rim ? p.y - 1.8 : p.y}) scale(${p.s})`} fill={rim ? RIM_FILL : p.tone}>
      {p.skirt ? (
        <>
          <path d="M-11.5 -62L-2.5 -62L-4 -5L-11 -5ZM2.5 -62L11.5 -62L11 -5L4 -5Z" />
          <path d={`M${-hip} -122L${hip} -122L${hip + 8} -58Q0 -53 ${-hip - 8} -58Z`} />
        </>
      ) : (
        <path d={`M${-hip} -120L-1.5 -120L-3.5 -5L${f(-hip * 0.5 - 4)} -5ZM1.5 -120L${hip} -120L${f(hip * 0.5 + 4)} -5L3.5 -5Z`} />
      )}
      <ellipse cx={f(-hip * 0.3 - 3)} cy={-3} rx={8} ry={3.6} />
      <ellipse cx={f(hip * 0.3 + 3)} cy={-3} rx={8} ry={3.6} />
      <path
        d={`M${-b} -196C${-b} -207 ${-b + 7} -212 ${-b + 15} -214L${b - 15} -214C${b - 7} -212 ${b} -207 ${b} -196C${b - 2} -180 ${f(waist)} -170 ${f(waist)} -158C${f(waist)} -144 ${f(hip)} -136 ${f(hip)} -116L${f(-hip)} -116C${f(-hip)} -136 ${f(-waist)} -144 ${f(-waist)} -158C${f(-waist)} -170 ${-b + 2} -180 ${-b} -196Z`}
      />
      {p.pack && !rim && (
        <>
          <rect x={f(-b * 0.58)} y={-204} width={f(b * 1.16)} height={74} rx={11} fill="#1F4A70" />
          <rect x={f(-b * 0.58)} y={-186} width={f(b * 1.16)} height={2.5} fill="#0B1A33" opacity="0.6" />
        </>
      )}
      {p.bag && !rim && (
        <>
          <path d={`M${b - 8} -213L${f(-hip + 2)} -132`} stroke="#2A5A86" strokeWidth={3} />
          <rect x={f(-hip - 9)} y={-146} width={19} height={23} rx={5} fill="#2A5A86" />
        </>
      )}
      <path d={armPath(arm, p.hug ?? len)} transform={`translate(${-sx} -206) rotate(${leftTurn})`} />
      <path d={armPath(arm, len)} transform={`translate(${sx} -206) rotate(-6)`} />
      <rect x={fem ? -5 : -6.5} y={-230} width={fem ? 10 : 13} height={20} />
      {!fem && (
        <>
          <ellipse cx={-14.5} cy={-236} rx={2.8} ry={5} />
          <ellipse cx={14.5} cy={-236} rx={2.8} ry={5} />
        </>
      )}
      <g fill={hairFill}>
        <ellipse cy={-238} rx={fem ? 13 : 14.5} ry={fem ? 16 : 17.5} />
        {p.hair === 'pony' && (
          <>
            <path d="M-2 -250C-9 -262 7 -268 9 -255C13 -238 13 -219 6 -204C3 -198 -2 -202 -1 -210C1 -226 2 -240 -2 -250Z" />
            <ellipse cx={1} cy={-251} rx={5} ry={3} />
          </>
        )}
        {p.hair === 'long' && <path d="M-13 -246C-16 -224 -19 -200 -22 -176C-12 -171 12 -171 22 -176C19 -200 16 -224 13 -246Z" />}
        {p.hair === 'bun' && <circle cx={1} cy={-253} r={8.5} />}
        {p.hair === 'short' && <path d="M-15.5 -236C-17 -254 -8 -259 0 -259C9 -259 17 -254 15.5 -236Z" />}
        {p.hair === 'quiff' && <path d="M-15.5 -238C-18 -256 -7 -264 3 -263C13 -262 18 -253 15.5 -238Z" />}
      </g>
    </g>
  );
};

const BIRDS = [
  [0, 0, 1],
  [28, -12, 0.85],
  [52, 7, 0.9],
  [80, -20, 0.75],
  [104, -4, 0.8],
];
const WING_UP = 'M-9 1Q-4.5 -5 0 0Q4.5 -5 9 1';
const WING_DOWN = 'M-9 -3Q-4.5 3 0 0Q4.5 3 9 -3';

export const LaunchScene: React.FC<{ progress: MotionValue<number>; reduce: boolean; className?: string }> = ({ progress, reduce, className }) => {
  // Parallax: the sky lags the page, the far city barely moves, the terrace and people move most.
  const skyY = useTransform(progress, [0, 1], [-16, 16]);
  const farY = useTransform(progress, [0, 1], [-8, 8]);
  const nearY = useTransform(progress, [0, 1], [24, -24]);
  const fgY = useTransform(progress, [0, 1], [50, -50]);
  const drift = (y: MotionValue<number>) => (reduce ? undefined : { y });
  // Loops (rays, birds, twinkling windows) run only while the panorama is on screen; remounting via `key` stops them.
  const ref = useRef<SVGSVGElement>(null);
  const live = useInView(ref) && !reduce;
  const twinkle = live ? 'motion-safe:animate-pulse' : undefined;

  return (
    <svg ref={ref} viewBox="0 -700 1600 1300" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden focusable="false">
      <defs>
        <linearGradient id="ls-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-700" x2="0" y2="460">
          <stop offset="0" stopColor="#075985" />
          <stop offset="0.6" stopColor="#0369A1" />
          <stop offset="0.7" stopColor="#0284C7" />
          <stop offset="0.82" stopColor="#38BDF8" />
          <stop offset="0.915" stopColor="#9EDBFB" />
          <stop offset="0.97" stopColor="#E0F2FE" />
          <stop offset="1" stopColor="#F7FCFF" />
        </linearGradient>
        <radialGradient id="ls-glow">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.07" stopColor="#FFF7E6" stopOpacity="0.95" />
          <stop offset="0.2" stopColor="#E0F2FE" stopOpacity="0.5" />
          <stop offset="0.45" stopColor="#BAE6FD" stopOpacity="0.2" />
          <stop offset="1" stopColor="#7DD3FC" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ls-rim" gradientUnits="userSpaceOnUse" x1="0" y1="-262" x2="0" y2="-120">
          <stop offset="0" stopColor="#E0F2FE" />
          <stop offset="0.45" stopColor={RIM} stopOpacity="0.85" />
          <stop offset="1" stopColor={RIM} stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ls-soft">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ls-warm">
          <stop offset="0" stopColor="#FFEFCC" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFF7E6" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ls-ray" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="980">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ls-far" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="460">
          <stop offset="0" stopColor="#A9D7F1" />
          <stop offset="1" stopColor="#DCF0FB" />
        </linearGradient>
        <linearGradient id="ls-mid" gradientUnits="userSpaceOnUse" x1="0" y1="280" x2="0" y2="500">
          <stop offset="0" stopColor="#5C9FCD" />
          <stop offset="1" stopColor="#9FCFEC" />
        </linearGradient>
        <linearGradient id="ls-low" gradientUnits="userSpaceOnUse" x1="0" y1="490" x2="0" y2="600">
          <stop offset="0" stopColor="#3F82B4" />
          <stop offset="1" stopColor="#2A6697" />
        </linearGradient>
        <linearGradient id="ls-near" gradientUnits="userSpaceOnUse" x1="0" y1="120" x2="0" y2="620">
          <stop offset="0" stopColor="#2E74A4" />
          <stop offset="0.5" stopColor="#1C5583" />
          <stop offset="1" stopColor="#123B63" />
        </linearGradient>
        <linearGradient id="ls-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="0.7" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="ls-land" gradientUnits="userSpaceOnUse" x1="0" y1="470" x2="0" y2="620">
          <stop offset="0" stopColor="#B8DEF2" />
          <stop offset="1" stopColor="#6FAAD5" />
        </linearGradient>
        <linearGradient id="ls-water" gradientUnits="userSpaceOnUse" x1="0" y1="450" x2="0" y2="625">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.2" stopColor="#BFE6FA" />
          <stop offset="0.55" stopColor="#6CBCEB" />
          <stop offset="1" stopColor="#2F8FD0" />
        </linearGradient>
        <linearGradient id="ls-reflect" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ls-glass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="0.3" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="1" stopColor="#E0F2FE" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="ls-floor" gradientUnits="userSpaceOnUse" x1="0" y1="562" x2="0" y2="660">
          <stop offset="0" stopColor="#3C719C" />
          <stop offset="0.35" stopColor="#1B3F64" />
          <stop offset="1" stopColor="#0D2341" />
        </linearGradient>
        <pattern id="ls-win" width="11" height="15" patternUnits="userSpaceOnUse">
          <rect x="3" y="4" width="5" height="8" fill="#BAE6FD" opacity="0.2" />
        </pattern>
        <clipPath id="ls-river-clip">
          <path d={RIVER} />
        </clipPath>
      </defs>

      <rect x="-40" y="-720" width="1680" height="1460" fill="url(#ls-sky)" />

      {/* Sun, slow rays and lit cloud streaks */}
      <motion.g style={drift(skyY)}>
        <circle cx={SUN.x} cy={SUN.y} r="560" fill="url(#ls-glow)" />
        <g transform={`translate(${SUN.x} ${SUN.y})`}>
          <motion.path
            key={String(live)}
            d={rays}
            fill="url(#ls-ray)"
            animate={live ? { rotate: 360 } : undefined}
            transition={{ duration: 240, ease: 'linear', repeat: Infinity }}
          />
        </g>
        <circle cx={SUN.x} cy={SUN.y} r="110" fill="url(#ls-soft)" />
        <circle cx={SUN.x} cy={SUN.y} r="78" fill="url(#ls-warm)" />
        <circle cx={SUN.x} cy={SUN.y} r="34" fill="#FFFCF2" />
        <ellipse cx="560" cy="150" rx="300" ry="9" fill="url(#ls-soft)" opacity="0.35" />
        <ellipse cx="1300" cy="110" rx="240" ry="7" fill="url(#ls-soft)" opacity="0.3" />
        <ellipse cx="760" cy="300" rx="280" ry="11" fill="url(#ls-soft)" opacity="0.6" />
        <ellipse cx="1150" cy="330" rx="230" ry="8" fill="url(#ls-warm)" opacity="0.8" />
        <ellipse cx="1420" cy="250" rx="200" ry="9" fill="url(#ls-soft)" opacity="0.6" />
      </motion.g>

      {/* Birds drifting across the sky */}
      <motion.g
        key={String(live)}
        initial={{ x: 980 }}
        animate={live ? { x: [980, 1800, -200, 980] } : undefined}
        transition={{ duration: 120, ease: 'linear', times: [0, 0.41, 0.41, 1], repeat: Infinity }}
      >
        <g transform="translate(0 196)" fill="none" stroke="#0B1A33" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
          {BIRDS.map(([x, y, s], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              <motion.path
                d={WING_UP}
                animate={live ? { d: [WING_UP, WING_DOWN, WING_UP] } : undefined}
                transition={{ duration: 0.9 + i * 0.13, ease: 'easeInOut', repeat: Infinity }}
              />
            </g>
          ))}
        </g>
      </motion.g>

      {/* Far city in the haze, with a needle tower and twin towers */}
      <motion.g style={drift(farY)}>
        <g fill="url(#ls-far)">
          <path d={far.d} />
          <path d="M694 492L698 300H706L710 492Z" />
          <ellipse cx="702" cy="298" rx="17" ry="9" />
          <ellipse cx="702" cy="272" rx="7" ry="5" />
          <path d="M701 272V214H703V272Z" />
          <path d={towerPath(1176, 26, 272, 492, 'mast') + towerPath(1210, 26, 280, 492, 'mast')} />
        </g>
        <rect x="-40" y="452" width="1680" height="60" fill="#DCF0FB" />
        <rect x="-40" y="360" width="1680" height="110" fill="url(#ls-haze)" />
      </motion.g>

      {/* Mid city, the river mouth under the sun, glare on the horizon */}
      <path d={mid.d} fill="url(#ls-mid)" />
      <path d={midEdges} fill="#E0F2FE" opacity="0.55" />
      <path d={midLights.d} fill="#F0F9FF" opacity="0.85" />
      {midLights.twinkle.map((w, i) => (
        <rect key={i} x={w.x} y={w.y} width="3" height="4.5" fill="#FFF7E6" className={twinkle} style={{ animationDuration: `${2.6 + (i % 4) * 0.9}s`, animationDelay: `${(i * 0.7) % 3}s` }} />
      ))}
      <rect x="-40" y="420" width="1680" height="80" fill="url(#ls-haze)" />
      <rect x="-40" y="486" width="1680" height="260" fill="url(#ls-land)" />
      <path d={RIVER} fill="url(#ls-water)" />
      <g clipPath="url(#ls-river-clip)">
        <path d="M845 450H895L905 630H835Z" fill="url(#ls-reflect)" opacity="0.7" />
        {shimmer.map(([x, y, w], i) => (
          <rect key={i} x={x} y={y} width={w} height={y < 520 ? 1.2 : 1.8} rx="0.9" fill="#FFFFFF" className={i % 2 ? twinkle : undefined} style={{ animationDuration: `${1.8 + (i % 3) * 0.7}s`, animationDelay: `${(i * 0.37) % 2}s` }} />
        ))}
      </g>
      <ellipse cx={SUN.x} cy="452" rx="780" ry="60" fill="url(#ls-soft)" opacity="0.35" />
      <circle cx={SUN.x} cy={SUN.y} r="170" fill="url(#ls-soft)" opacity="0.45" />

      {/* Near city: low blocks by the water and tall towers in deeper blue */}
      <motion.g style={drift(nearY)}>
        <path d={low.d} fill="url(#ls-low)" />
        <path d={lowLights.d} fill="#E0F2FE" opacity="0.75" />
        {lowLights.twinkle.map((w, i) => (
          <rect key={i} x={w.x} y={w.y} width="3" height="4.5" fill="#FFF7E6" className={twinkle} style={{ animationDuration: `${3 + (i % 3)}s`, animationDelay: `${(i * 0.9) % 4}s` }} />
        ))}
        {near.map((t) => {
          const lit = t.x + t.w / 2 < SUN.x ? t.x + t.w - 3 : t.x;
          const winTop = t.top + (t.cap === 'setback' ? 26 : 10);
          return (
            <g key={t.x}>
              <path d={towerPath(t.x, t.w, t.top, 740, t.cap)} fill="url(#ls-near)" />
              <rect x={t.x + 5} y={winTop} width={t.w - 10} height={740 - winTop} fill="url(#ls-win)" />
              <rect x={lit} y={t.top + (t.cap === 'setback' ? 18 : 0)} width="3" height="740" fill={RIM} opacity="0.5" />
              <rect x={t.x + (t.cap === 'setback' ? t.w * 0.16 : 0)} y={t.top} width={t.cap === 'setback' ? t.w * 0.68 : t.w} height="2" fill="#E0F2FE" opacity="0.6" />
            </g>
          );
        })}
        <path d={nearLit} fill="#FFF7E6" opacity="0.85" />
      </motion.g>

      {/* Terrace: glass railing, deck, long morning shadows, and the group */}
      <motion.g style={drift(fgY)}>
        <rect x="986" y="420" width="660" height="142" fill="url(#ls-glass)" />
        <ellipse cx="1060" cy="470" rx="130" ry="60" fill="url(#ls-soft)" opacity="0.35" />
        <path d="M1050 420h26l-44 142h-26zM1250 420h14l-44 142h-14zM1456 420h30l-44 142h-30z" fill="#FFFFFF" opacity="0.1" />
        {[988, 1098, 1208, 1318, 1428, 1538].map((x) => (
          <rect key={x} x={x} y="420" width="5" height="142" fill="#16324F" opacity="0.85" />
        ))}
        <rect x="982" y="412" width="660" height="8" rx="2" fill="#16324F" />
        <rect x="982" y="412" width="660" height="2" fill={RIM} opacity="0.8" />
        <rect x="986" y="556" width="660" height="7" fill="#0F2A47" />
        <path d="M988 562L962 740H944L974 562Z" fill="#0B1A33" />
        <path d="M988 562H1640V740H962Z" fill="url(#ls-floor)" />
        <rect x="988" y="562" width="652" height="1.6" fill={RIM} opacity="0.6" />
        <ellipse cx="1110" cy="570" rx="170" ry="7" fill="url(#ls-soft)" opacity="0.4" />
        <g fill="#0B1A33" opacity="0.45">
          {people.map((p) => (
            <path key={p.x} d={`M${f(p.x - 14 * p.s)} ${p.y}H${f(p.x + 14 * p.s)}L${p.x + 78} 740H${p.x + 14}Z`} />
          ))}
        </g>
        {people.map((p) => (
          <g key={p.x}>
            <Figure p={p} rim />
            <Figure p={p} />
          </g>
        ))}
      </motion.g>
    </svg>
  );
};
