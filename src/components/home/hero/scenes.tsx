// Twelve illustrated stages of an intern's journey (viewBox 960x600), original SVG art in the AB TechSol palette.
// On desktop the left quarter fades into the page and roughly the top 90 units can be cropped, so subjects sit right of x 250.
import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Atom,
  Award,
  BookOpen,
  Braces,
  Briefcase,
  Code2,
  Database,
  FileText,
  Flag,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  LucideIcon,
  ThumbsUp,
  Users,
} from 'lucide-react';
import { audience, Back, Front, girl, girlBlazer, Look, mentor, mentorF, peer, teammate } from './Person';

export const SCENE_W = 960;
export const SCENE_H = 600;

/* ---------------------------------- motion ---------------------------------- */

const pop = (delay: number, bounce = 0.35) => ({
  initial: { scale: 0.3, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { type: 'spring' as const, bounce, duration: 0.7, delay },
});
const fadeIn = (delay: number, duration = 0.5) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration, delay },
});
const draw = (delay: number, duration = 0.8) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration, delay, ease: 'easeInOut' as const }, opacity: { duration: 0.01, delay } },
});
const seeded = (seed: number) => {
  let s = seed;
  return () => (s = (s * 9301 + 49297) % 233280) / 233280;
};

/* ----------------------------------- kit ----------------------------------- */

const At: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>
);

const Wall: React.FC<{ id: string; c: [string, string] }> = ({ id, c }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={c[0]} />
        <stop offset="1" stopColor={c[1]} />
      </linearGradient>
    </defs>
    <rect width={SCENE_W} height={SCENE_H} fill={`url(#${id})`} />
  </>
);

const Desk: React.FC<{ y: number; tone?: 'wood' | 'white' | 'grey' }> = ({ y, tone = 'wood' }) => {
  const c = { wood: ['#E8D2B6', '#D6B893', '#C4A07A'], white: ['#FFFFFF', '#EEF6FC', '#DCEBF7'], grey: ['#E2E8F0', '#CBD5E1', '#B6C3D3'] }[tone];
  return (
    <g>
      <rect y={y} width={SCENE_W} height={SCENE_H - y} fill={c[1]} />
      <rect y={y} width={SCENE_W} height={10} fill={c[0]} />
      <rect y={y + 10} width={SCENE_W} height={4} fill={c[2]} opacity={0.6} />
    </g>
  );
};

/** The AB TechSol mark: navy tile with the monogram. */
const AbMark: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect width={40} height={40} rx={10} fill="#0B1A33" />
    <text x={20} y={27} textAnchor="middle" fontSize={19} fontWeight={800} fill="#38BDF8" letterSpacing={-0.5}>
      AB
    </text>
  </g>
);

const Wordmark: React.FC<{ x: number; y: number; size: number }> = ({ x, y, size }) => (
  <text x={x} y={y} fontSize={size} fontWeight={700} fill="#0B1A33" letterSpacing={-size * 0.02}>
    <tspan fill="#0596D9">AB</tspan> TechSol
  </text>
);

/** A laptop seen from behind, lid towards us. */
const LaptopBack: React.FC<{ x: number; y: number; w: number; h: number; mark?: boolean }> = ({ x, y, w, h, mark = true }) => (
  <g>
    <path d={`M${x + 6} ${y + h} L${x} ${y + 8} Q${x} ${y} ${x + 8} ${y} H${x + w - 8} Q${x + w} ${y} ${x + w} ${y + 8} L${x + w - 6} ${y + h} Z`} fill="#D5DEE8" stroke="#94A3B8" strokeWidth={1.5} />
    <path d={`M${x + 14} ${y + 6} L${x + w * 0.42} ${y + 6} L${x + w * 0.28} ${y + h - 4} L${x + 10} ${y + h - 4} Z`} fill="#FFFFFF" opacity={0.35} />
    {mark && <AbMark x={x + w / 2 - 12} y={y + h / 2 - 12} s={0.6} />}
  </g>
);

const CityWindow: React.FC<{ id: string; x: number; y: number; w: number; h: number; night?: boolean; dusk?: boolean; seed?: number }> = ({
  id,
  x,
  y,
  w,
  h,
  night,
  dusk,
  seed = 5,
}) => {
  const r = seeded(seed);
  const blds: { x: number; w: number; h: number }[] = [];
  for (let bx = x - 6; bx < x + w; ) {
    const bw = 16 + r() * 26;
    blds.push({ x: bx, w: bw, h: h * (0.25 + r() * 0.45) });
    bx += bw + 3 + r() * 5;
  }
  const sky = night ? ['#0B1F3A', '#1D4874'] : dusk ? ['#8CCBF2', '#FFE2C2'] : ['#8DCFF5', '#E6F5FE'];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky[0]} />
          <stop offset="1" stopColor={sky[1]} />
        </linearGradient>
        <clipPath id={`${id}-c`}>
          <rect x={x} y={y} width={w} height={h} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-s)`} />
        {night && <circle cx={x + w * 0.75} cy={y + h * 0.36} r={12} fill="#F8FAFC" opacity={0.9} />}
        {dusk && <circle cx={x + w * 0.6} cy={y + h * 0.62} r={26} fill="#FFF7E6" style={{ filter: 'drop-shadow(0 0 14px #FFFFFF)' }} />}
        {blds.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={y + h - b.h} width={b.w} height={b.h} fill={night ? '#173F66' : dusk ? '#A9CBE6' : '#B4DCF5'} />
            {night &&
              Array.from({ length: Math.floor(b.h / 22) }, (_, k) => (
                <rect key={k} x={b.x + 4 + ((k * 7) % Math.max(4, b.w - 10))} y={y + h - b.h + 8 + k * 20} width={4} height={5} fill="#FDE68A" opacity={0.85} />
              ))}
          </g>
        ))}
      </g>
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={night ? '#0F2744' : '#FFFFFF'} strokeWidth={9} />
      <path d={`M${x + w / 2} ${y} V${y + h} M${x} ${y + h * 0.42} H${x + w}`} stroke={night ? '#0F2744' : '#FFFFFF'} strokeWidth={6} />
    </g>
  );
};

const Plant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {(
      [
        [-16, -62, -28, '#34D399'],
        [14, -66, 24, '#10B981'],
        [-2, -78, -4, '#6EE7B7'],
        [-26, -42, -55, '#10B981'],
        [24, -44, 52, '#34D399'],
      ] as const
    ).map(([cx, cy, rot, c], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={10} ry={30} transform={`rotate(${rot} ${cx} ${cy})`} fill={c} />
    ))}
    <path d="M-22 -30 H22 L17 0 H-17 Z" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={2} />
  </g>
);

const Shelf: React.FC<{ x: number; y: number; w: number; seed: number; dark?: boolean }> = ({ x, y, w, seed, dark }) => {
  const r = seeded(seed);
  const books: { x: number; w: number; h: number; c: string }[] = [];
  const cs = ['#0EA5E9', '#16324F', '#7DD3FC', '#F59E0B', '#34D399', '#E2E8F0'];
  for (let bx = x + 8; bx < x + w * 0.62; ) {
    const bw = 7 + r() * 7;
    books.push({ x: bx, w: bw, h: 26 + r() * 14, c: cs[Math.floor(r() * cs.length)] });
    bx += bw + 1.5;
  }
  return (
    <g>
      {books.map((b, i) => (
        <rect key={i} x={b.x} y={y - b.h} width={b.w} height={b.h} rx={1.5} fill={b.c} />
      ))}
      <Plant x={x + w * 0.82} y={y} s={0.45} />
      <rect x={x} y={y} width={w} height={7} rx={2} fill={dark ? '#5B4636' : '#D6B893'} />
    </g>
  );
};

const DeskLamp: React.FC<{ x: number; y: number; b: number }> = ({ x, y, b }) => (
  <g>
    <defs>
      <radialGradient id={`lamp-${x}`}>
        <stop offset="0" stopColor="#FFE8B0" stopOpacity="0.85" />
        <stop offset="1" stopColor="#FFE8B0" stopOpacity="0" />
      </radialGradient>
    </defs>
    <motion.ellipse cx={x - 40} cy={y - 30} rx={150} ry={110} fill={`url(#lamp-${x})`} {...fadeIn(b, 1)} />
    <path d={`M${x} ${y} V${y - 10} L${x - 14} ${y - 70} L${x - 40} ${y - 96}`} stroke="#334155" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x={x - 18} y={y - 8} width={36} height={8} rx={4} fill="#334155" />
    <path d={`M${x - 66} ${y - 82} L${x - 34} ${y - 112} L${x - 20} ${y - 90} Z`} fill="#0B1A33" />
    <ellipse cx={x - 46} cy={y - 84} rx={14} ry={5} transform={`rotate(-40 ${x - 46} ${y - 84})`} fill="#FFF3C4" />
  </g>
);

const Mug: React.FC<{ x: number; y: number; text: [string, string]; b: number; steam?: boolean }> = ({ x, y, text, b, steam }) => (
  <g>
    <path d={`M${x + 34} ${y - 32} q14 0 14 12 q0 12 -14 12`} fill="none" stroke="#E2E8F0" strokeWidth={5} />
    <rect x={x} y={y - 44} width={36} height={44} rx={6} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
    <text x={x + 18} y={y - 24} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#0596D9">
      {text[0]}
    </text>
    <text x={x + 18} y={y - 14} textAnchor="middle" fontSize={7.5} fontWeight={700} fill="#0B1A33">
      {text[1]}
    </text>
    {steam &&
      [0, 1].map((k) => (
        <motion.path
          key={k}
          d={`M${x + 12 + k * 12} ${y - 50} q-5 -8 0 -14 q5 -6 0 -14`}
          fill="none"
          stroke="#CBD5E1"
          strokeWidth={2}
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, delay: b + k * 0.8 }}
        />
      ))}
  </g>
);

const BookStack: React.FC<{ x: number; y: number; labels: string[] }> = ({ x, y, labels }) => {
  const cs = ['#16324F', '#0EA5E9', '#E2E8F0', '#027DBC'];
  return (
    <g>
      {labels.map((t, i) => {
        const w = 150 - i * 10;
        const by = y - (i + 1) * 22;
        const c = cs[i % cs.length];
        return (
          <g key={t}>
            <rect x={x + i * 5} y={by} width={w} height={21} rx={3} fill={c} />
            <rect x={x + i * 5 + w - 10} y={by + 2} width={8} height={17} fill="#FFFFFF" opacity={0.85} />
            <text x={x + i * 5 + 10} y={by + 14.5} fontSize={10} fontWeight={800} letterSpacing={0.6} fill={c === '#E2E8F0' ? '#0B1A33' : '#FFFFFF'}>
              {t}
            </text>
          </g>
        );
      })}
    </g>
  );
};

const CLOUD = 'M-60 32 Q-88 32 -84 6 Q-80 -18 -56 -18 Q-52 -50 -20 -48 Q2 -68 28 -52 Q60 -58 66 -26 Q90 -20 86 6 Q82 34 56 32 Z';

/** Thought cloud with an icon; pops in, then drifts gently. */
const Thought: React.FC<{ x: number; y: number; icon: LucideIcon; delay: number }> = ({ x, y, icon: I, delay }) => {
  const still = useReducedMotion();
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g {...pop(delay)}>
        <motion.g animate={still ? undefined : { y: [0, -5] }} transition={{ duration: 2.2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: delay + 0.7 }}>
          <g transform="scale(0.55)">
            <path d={CLOUD} fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={4.5} />
          </g>
          <I x={-17} y={-19} width={34} height={34} stroke="#0284C7" strokeWidth={2} />
        </motion.g>
      </motion.g>
    </g>
  );
};

/** Round speech bubble with an icon and a small tail. */
const Bubble: React.FC<{ x: number; y: number; icon: LucideIcon; delay: number; r?: number; tail?: -1 | 1; tone?: 'sky' | 'mint' | 'amber' }> = ({
  x,
  y,
  icon: I,
  delay,
  r = 30,
  tail = 1,
  tone = 'sky',
}) => {
  const still = useReducedMotion();
  const c = { sky: ['#FFFFFF', '#BAE6FD', '#0284C7'], mint: ['#ECFDF5', '#6EE7B7', '#059669'], amber: ['#FFFBEB', '#FCD34D', '#B45309'] }[tone];
  const s = r * 1.1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g {...pop(delay)}>
        <motion.g animate={still ? undefined : { y: [0, -4] }} transition={{ duration: 2, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut', delay: delay + 0.7 }}>
          <path d={`M${tail * r * 0.2} ${r * 0.85} L${tail * r * 0.55} ${r * 1.35} L${tail * r * 0.65} ${r * 0.6} Z`} fill={c[0]} stroke={c[1]} strokeWidth={2} strokeLinejoin="round" />
          <circle r={r} fill={c[0]} stroke={c[1]} strokeWidth={2.5} style={{ filter: 'drop-shadow(0 8px 14px rgba(11,26,51,0.14))' }} />
          <path d={`M${tail * r * 0.22} ${r * 0.8} L${tail * r * 0.62} ${r * 0.62}`} stroke={c[0]} strokeWidth={4} />
          <I x={-s / 2} y={-s / 2} width={s} height={s} stroke={c[2]} strokeWidth={1.9} />
        </motion.g>
      </motion.g>
    </g>
  );
};

const Check: React.FC<{ x: number; y: number; delay: number; r?: number }> = ({ x, y, delay, r = 13 }) => (
  <g transform={`translate(${x} ${y})`}>
    <motion.g {...pop(delay, 0.45)}>
      <circle r={r} fill="#10B981" stroke="#FFFFFF" strokeWidth={2.5} />
      <path d={`M${-r * 0.45} 0 l${r * 0.3} ${r * 0.32} l${r * 0.6} ${-r * 0.62}`} fill="none" stroke="#FFFFFF" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </motion.g>
  </g>
);

const Chip: React.FC<{ x: number; y: number; w: number; text: string; delay: number; tone?: 'mint' | 'sky' }> = ({ x, y, w, text, delay, tone = 'mint' }) => {
  const c = tone === 'mint' ? ['#ECFDF5', '#6EE7B7', '#065F46', '#10B981'] : ['#F0F9FF', '#7DD3FC', '#075985', '#0EA5E9'];
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g {...pop(delay)}>
        <rect x={-w / 2} y={-15} width={w} height={30} rx={15} fill={c[0]} stroke={c[1]} strokeWidth={2} style={{ filter: 'drop-shadow(0 8px 14px rgba(11,26,51,0.12))' }} />
        <circle cx={-w / 2 + 16} r={5} fill={c[3]} />
        <text x={-w / 2 + 28} y={4.5} fontSize={12.5} fontWeight={700} fill={c[2]}>
          {text}
        </text>
      </motion.g>
    </g>
  );
};

const Sparkle: React.FC<{ x: number; y: number; s?: number; delay: number }> = ({ x, y, s = 1, delay }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <motion.path d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12 Z" fill="#FCD34D" {...pop(delay, 0.5)} />
  </g>
);

/** Reveals its children left to right, like text being typed. */
const Typed: React.FC<{ id: string; x: number; y: number; w: number; h: number; delay: number; duration?: number; children: React.ReactNode }> = ({
  id,
  x,
  y,
  w,
  h,
  delay,
  duration = 0.6,
  children,
}) => (
  <g>
    <defs>
      <clipPath id={id}>
        <motion.rect x={x} y={y} height={h} initial={{ width: 0 }} animate={{ width: w }} transition={{ duration, delay, ease: 'linear' }} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

const Bokeh: React.FC<{ seed: number }> = ({ seed }) => {
  const r = seeded(seed);
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={240 + r() * 720} cy={40 + r() * 360} r={10 + r() * 26} fill={i % 3 === 0 ? '#FFE8B0' : '#FFFFFF'} opacity={0.25 + r() * 0.3} />
      ))}
    </g>
  );
};

/* --------------------------------- scenes --------------------------------- */

/** 1. Confused: late night, degree nearly done, no idea what comes next. */
const ConfusedScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c1w" c={['#16304F', '#29507C']} />
    <CityWindow id="c1v" x={250} y={70} w={240} h={290} night seed={4} />
    {[
      { x: 820, y: 120, r: -5, t: 'Which stack?', c: '#FEF3C7' },
      { x: 880, y: 196, r: 4, t: 'No experience', c: '#E0F2FE' },
      { x: 808, y: 262, r: -3, t: 'Next step?', c: '#FCE7F3' },
    ].map((n) => (
      <g key={n.t} transform={`translate(${n.x} ${n.y}) rotate(${n.r})`}>
        <rect x={-50} y={-28} width={100} height={56} rx={4} fill={n.c} />
        <circle cy={-22} r={4} fill="#E11D48" />
        <text y={6} textAnchor="middle" fontSize={13} fontWeight={700} fill="#334155">
          {n.t}
        </text>
      </g>
    ))}
    <DeskLamp x={930} y={470} b={b} />
    <At x={600} y={522} s={1.5}>
      <Front look={girl} pose="think" expr="worried" />
    </At>
    <LaptopBack x={700} y={376} w={150} h={96} />
    <Desk y={470} />
    <path d="M488 492 L600 484 L606 510 L492 518 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
    <path d="M500 498 H590 M502 506 H580" stroke="#CBD5E1" strokeWidth={2} />
    <Mug x={420} y={470} text={['Loading', 'future...']} b={b} />
    <BookStack x={300} y={600} labels={['NOW WHAT?', 'WHICH ROLE?', 'NO EXPERIENCE']} />
    <motion.circle cx={566} cy={196} r={4} fill="#FFFFFF" {...pop(b + 0.2)} />
    <motion.circle cx={548} cy={176} r={6} fill="#FFFFFF" {...pop(b + 0.3)} />
    <Thought x={470} y={146} icon={HelpCircle} delay={b + 0.4} />
    <Thought x={604} y={118} icon={GraduationCap} delay={b + 0.75} />
    <Thought x={738} y={150} icon={Briefcase} delay={b + 1.1} />
  </g>
);

/** 2. Discover: she walks up to the AB TechSol studio. */
const DiscoverScene: React.FC<{ b: number }> = ({ b }) => {
  const reduce = useReducedMotion();
  const [walking, setWalking] = useState(!reduce);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setWalking(false), (b + 2.8) * 1000);
    return () => clearTimeout(t);
  }, [b, reduce]);
  const walk = { duration: 2.8, delay: b, ease: [0.3, 0.55, 0.45, 1] as const };
  return (
    <g>
      <Wall id="c2w" c={['#A9DBF8', '#F2FAFF']} />
      <rect x={300} y={-10} width={700} height={540} fill="#F5FAFE" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={312 + i * 58} y={-10} width={10} height={250} fill="#E3EFF8" />
      ))}
      <motion.rect x={498} y={84} width={404} height={158} rx={22} fill="#BAE6FD" initial={{ opacity: 0 }} animate={{ opacity: [0, 0.9, 0.55] }} transition={{ duration: 1.4, delay: b + 0.4 }} style={{ filter: 'blur(14px)' }} />
      <rect x={510} y={96} width={380} height={134} rx={16} fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={2} />
      <AbMark x={532} y={124} s={1.9} />
      <Wordmark x={624} y={186} size={52} />
      <rect x={400} y={250} width={520} height={280} fill="#FFF9F0" />
      {[470, 590, 710, 830].map((x) => (
        <ellipse key={x} cx={x} cy={266} rx={34} ry={5} fill="#FFF1CC" />
      ))}
      <rect x={560} y={430} width={200} height={66} rx={8} fill="#FFFFFF" stroke="#E2E8F0" strokeWidth={2} />
      <AbMark x={646} y={446} s={0.75} />
      <At x={600} y={436} s={0.42}>
        <Front look={mentorF} pose="rest" expr="happy" />
      </At>
      <At x={830} y={438} s={0.55}>
        <Back look={peer} legs />
      </At>
      <At x={470} y={446} s={0.5}>
        <Back look={audience[0]} legs />
      </At>
      {[400, 500, 620, 700, 820, 920].map((x) => (
        <rect key={x} x={x - 4} y={250} width={8} height={280} fill="#CBD5E1" />
      ))}
      <path d="M410 250 L470 250 L420 400 Z M710 250 L750 250 L712 360 Z" fill="#FFFFFF" opacity={0.4} />
      <rect x={396} y={240} width={528} height={12} fill="#16324F" />
      <Plant x={360} y={540} s={2.4} />
      <Plant x={948} y={540} s={2.2} />
      <rect y={530} width={SCENE_W} height={70} fill="#EEF6FC" />
      <path d="M0 530 H960" stroke="#BAE6FD" strokeWidth={2} />
      <motion.g initial={reduce ? false : { x: 470, y: 543 }} animate={{ x: 612, y: 448 }} transition={walk}>
        <motion.g initial={reduce ? false : { scale: 1.65 }} animate={{ scale: 0.95 }} transition={walk} style={{ originX: 0.5, originY: 1 }}>
          <Back look={girl} legs walking={walking} />
        </motion.g>
      </motion.g>
      <Sparkle x={904} y={110} delay={b + 1.2} />
      <Sparkle x={500} y={96} s={0.6} delay={b + 1.4} />
    </g>
  );
};

const milestones: { x: number; y: number; icon: LucideIcon; t: string }[] = [
  { x: 560, y: 286, icon: BookOpen, t: 'Learn' },
  { x: 664, y: 240, icon: Code2, t: 'Real projects' },
  { x: 750, y: 196, icon: Users, t: 'Mentors' },
  { x: 826, y: 158, icon: Award, t: 'Certificate' },
  { x: 876, y: 112, icon: Flag, t: 'Career' },
];

const ROAD = 'M500 300 C560 300 560 286 600 270 C660 246 650 240 700 222 C760 200 760 190 800 170 C840 150 850 120 890 104';

/** 3. Counselling: an orientation call turns goals into a roadmap. */
const CounsellingScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c3w" c={['#EAF5FD', '#FAFDFF']} />
    <CityWindow id="c3v" x={250} y={70} w={200} h={300} dusk seed={8} />
    <rect x={476} y={66} width={446} height={262} rx={12} fill="#0B1A33" />
    <rect x={486} y={76} width={426} height={242} rx={6} fill="#F8FCFF" />
    <AbMark x={500} y={88} s={0.7} />
    <Wordmark x={536} y={109} size={15} />
    <text x={500} y={146} fontSize={13} fontWeight={700} fill="#334155">
      Your roadmap
    </text>
    <motion.path d={ROAD} fill="none" stroke="#16324F" strokeWidth={18} strokeLinecap="round" {...draw(b + 0.3, 1.4)} />
    <motion.path d={ROAD} fill="none" stroke="#FCD34D" strokeWidth={2} strokeDasharray="8 8" {...draw(b + 0.5, 1.4)} />
    {milestones.map((m, i) => (
      <g key={m.t} transform={`translate(${m.x} ${m.y - 30})`}>
        <motion.g {...pop(b + 0.7 + i * 0.28)}>
          <circle r={17} fill="#FFFFFF" stroke="#0EA5E9" strokeWidth={2.5} />
          <m.icon x={-9} y={-9} width={18} height={18} stroke="#0284C7" strokeWidth={2} />
          <text y={-24} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0B1A33">
            {m.t}
          </text>
        </motion.g>
      </g>
    ))}
    <At x={812} y={540} s={1.28}>
      <Front look={mentorF} pose="talk" expr="happy" />
    </At>
    <LaptopBack x={630} y={392} w={130} h={84} />
    <Desk y={474} tone="white" />
    <At x={380} y={660} s={2.05}>
      <Back look={girl} />
    </At>
  </g>
);

/** 4. Learn Skills: evening study, new skills pop up one by one. */
const LearnScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c4w" c={['#D8EAF8', '#F2F8FD']} />
    <CityWindow id="c4v" x={250} y={70} w={210} h={290} dusk seed={12} />
    <Shelf x={790} y={170} w={160} seed={3} />
    <Shelf x={790} y={262} w={160} seed={9} />
    <g transform="translate(884 372) rotate(3)">
      <rect x={-46} y={-62} width={92} height={124} rx={4} fill="#FFFFFF" stroke="#BAE6FD" strokeWidth={2} />
      {['Learn.', 'Build.', 'Repeat.'].map((t, i) => (
        <text key={t} y={-22 + i * 26} textAnchor="middle" fontSize={17} fontWeight={800} fill={i === 1 ? '#0596D9' : '#0B1A33'}>
          {t}
        </text>
      ))}
    </g>
    <At x={590} y={522} s={1.5}>
      <Front look={girl} pose="write" expr="focus" />
    </At>
    <LaptopBack x={676} y={380} w={150} h={94} />
    <Desk y={470} />
    <path d="M520 488 L640 482 L646 512 L524 518 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={1.5} />
    <motion.path d="M532 494 h40 M534 502 h70" stroke="#38BDF8" strokeWidth={2.5} strokeLinecap="round" {...draw(b + 0.4, 1.6)} />
    <Mug x={440} y={470} text={['Hello,', 'World']} b={b} steam />
    <BookStack x={290} y={600} labels={['JAVASCRIPT', 'REACT', 'SQL BASICS']} />
    <Bubble x={470} y={178} icon={Atom} delay={b + 0.4} tail={1} />
    <Bubble x={596} y={118} icon={Braces} delay={b + 0.8} tail={-1} r={32} />
    <Bubble x={726} y={176} icon={Database} delay={b + 1.2} tail={-1} />
  </g>
);

const code = [
  { i: 0, w: 92, c: '#38BDF8' },
  { i: 1, w: 120, c: '#A78BFA' },
  { i: 1, w: 70, c: '#34D399' },
  { i: 2, w: 104, c: '#F472B6' },
  { i: 2, w: 80, c: '#FCD34D' },
  { i: 1, w: 96, c: '#38BDF8' },
  { i: 0, w: 40, c: '#E2E8F0' },
];

/** 5. Practice Coding: night practice at the desk until the tests go green. */
const PracticeScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c5w" c={['#16304F', '#29507C']} />
    <CityWindow id="c5v" x={250} y={60} w={200} h={250} night seed={17} />
    <Shelf x={800} y={150} w={150} seed={5} dark />
    <Shelf x={800} y={240} w={150} seed={11} dark />
    <rect x={474} y={330} width={18} height={140} fill="#334155" />
    <rect x={400} y={196} width={190} height={142} rx={9} fill="#0B1A33" />
    <rect x={408} y={204} width={174} height={126} rx={4} fill="#0F2744" />
    {code.map((r, k) => (
      <motion.rect key={k} x={420 + r.i * 12} y={216 + k * 15} height={6} rx={3} fill={r.c} initial={{ width: 0 }} animate={{ width: r.w }} transition={{ duration: 0.3, delay: b + 0.3 + k * 0.2, ease: 'easeOut' }} />
    ))}
    <Chip x={490} y={160} w={130} text="Tests passed" delay={b + 1.9} />
    <DeskLamp x={930} y={470} b={b} />
    <At x={660} y={522} s={1.5}>
      <Front look={girl} pose="type" expr="focus" />
    </At>
    <LaptopBack x={590} y={378} w={150} h={94} />
    <Desk y={470} />
    <Mug x={772} y={470} text={['Commit', 'daily']} b={b} steam />
    <Sparkle x={612} y={160} s={0.7} delay={b + 2.1} />
  </g>
);

const stages = ['Plan', 'Design', 'Develop', 'Test', 'Deploy'];

/** 6. Build Projects: a team capstone, ticked off stage by stage. */
const ProjectsScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c6w" c={['#EAF5FD', '#FAFDFF']} />
    <CityWindow id="c6v" x={250} y={70} w={170} h={290} seed={21} />
    <rect x={540} y={64} width={392} height={268} rx={8} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth={6} />
    <text x={790} y={112} fontSize={26} fontWeight={700} fill="#0B1A33" fontStyle="italic">
      Capstone
    </text>
    {stages.map((t, i) => (
      <g key={t}>
        <rect x={800} y={130 + i * 38} width={18} height={18} rx={3} fill="none" stroke="#334155" strokeWidth={2} />
        <motion.path d={`M803 ${139 + i * 38} l5 5 l9 -11`} fill="none" stroke="#10B981" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" {...draw(b + 0.6 + i * 0.35, 0.3)} />
        <text x={828} y={145 + i * 38} fontSize={16} fontWeight={600} fill="#334155">
          {t}
        </text>
      </g>
    ))}
    {['Ideas', 'Users', 'API', 'Schema'].map((t, i) => (
      <text key={t} x={566} y={112 + i * 26} fontSize={13} fontWeight={600} fill="#0596D9">
        • {t}
      </text>
    ))}
    <At x={390} y={528} s={1.3}>
      <Front look={peer} pose="talk" expr="happy" />
    </At>
    <At x={868} y={528} s={1.3}>
      <Front look={teammate} pose="rest" expr="happy" />
    </At>
    <At x={722} y={500} s={1.42}>
      <Front look={mentor} pose="talk" expr="happy" />
    </At>
    <At x={562} y={530} s={1.48}>
      <Front look={girl} pose="type" expr="happy" />
    </At>
    <LaptopBack x={494} y={392} w={140} h={88} />
    <Desk y={478} tone="white" />
    <g transform="translate(500 168)">
      <motion.g {...pop(b + 2.4)}>
        <motion.circle r={26} fill="#FDE68A" animate={{ opacity: [0.4, 0.9, 0.4] }} transition={{ duration: 1.8, repeat: Infinity, delay: b + 2.6 }} />
        <Lightbulb x={-17} y={-18} width={34} height={34} stroke="#B45309" strokeWidth={2} />
      </motion.g>
    </g>
  </g>
);

/** 7. Clarify Doubts: a mentor walks through the why, one doubt at a time. */
const ClarifyScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c7w" c={['#E3F1FC', '#F7FBFF']} />
    <rect x={250} y={40} width={710} height={400} fill="#D7ECFA" />
    <Bokeh seed={31} />
    {[420, 620, 820].map((x) => (
      <path key={x} d={`M${x} 40 V420`} stroke="#FFFFFF" strokeWidth={8} />
    ))}
    <path d="M600 0 V64" stroke="#334155" strokeWidth={2} />
    <path d="M572 92 Q600 50 628 92 Z" fill="#0B1A33" />
    <motion.ellipse cx={600} cy={100} rx={40} ry={12} fill="#FFE8B0" {...fadeIn(b, 0.8)} />
    <At x={424} y={530} s={1.5}>
      <Front look={girl} pose="talk" expr="happy" />
    </At>
    <At x={790} y={530} s={1.5}>
      <Front look={mentorF} pose="rest" expr="happy" />
    </At>
    <LaptopBack x={544} y={394} w={136} h={86} />
    <Desk y={478} />
    <Mug x={700} y={478} text={['Ask', 'anything']} b={b} steam />
    <Bubble x={500} y={170} icon={HelpCircle} delay={b + 0.4} tail={-1} />
    <Bubble x={712} y={160} icon={Lightbulb} delay={b + 1.3} tail={1} tone="amber" />
    <Chip x={606} y={270} w={150} text="Doubt cleared" delay={b + 2.1} />
  </g>
);

const jsLines = [
  { t: "const team = await getTeam('capstone');", c: '#E2E8F0' },
  { t: 'const shipped = team.filter((m) => m.done);', c: '#7DD3FC' },
  { t: '', c: '' },
  { t: 'console.log(`${shipped.length} features live`);', c: '#FCD34D' },
];

/** 8. Communication: she presents her capstone and explains the code. */
const CommunicationScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c8w" c={['#E6F3FC', '#F8FCFF']} />
    <rect x={520} y={64} width={414} height={262} rx={10} fill="#0F2744" stroke="#334155" strokeWidth={6} />
    <rect x={534} y={78} width={74} height={22} rx={4} fill="#1E3A5F" />
    <text x={546} y={94} fontSize={12} fontWeight={700} fill="#BAE6FD">
      app.js
    </text>
    {[1, 2, 3, 4, 5].map((n) => (
      <text key={n} x={540} y={130 + (n - 1) * 30} fontSize={12} fill="#64748B">
        {n}
      </text>
    ))}
    {jsLines.map((l, i) =>
      l.t ? (
        <Typed key={i} id={`c8-l${i}`} x={562} y={114 + i * 30} w={364} h={24} delay={b + 0.5 + i * 0.55} duration={0.5}>
          <text x={562} y={130 + i * 30} fontSize={12.5} fontWeight={600} fill={l.c}>
            {l.t}
          </text>
        </Typed>
      ) : null,
    )}
    <Plant x={300} y={480} s={1.5} />
    <At x={450} y={478} s={1.38}>
      <Front look={girl} pose="present" expr="happy" />
    </At>
    <rect y={470} width={SCENE_W} height={130} fill="#DCEBF7" />
    <rect y={470} width={SCENE_W} height={8} fill="#EEF6FC" />
    <At x={290} y={720} s={1.75}>
      <Back look={audience[0]} />
    </At>
    <At x={640} y={730} s={1.85}>
      <Back look={audience[1]} />
    </At>
    <At x={850} y={716} s={1.7}>
      <Back look={audience[2]} />
    </At>
    <Chip x={720} y={364} w={156} text="Capstone demo" delay={b + 2.6} tone="sky" />
  </g>
);

const roles = ['Frontend Developer', 'Full-stack Developer', 'UI/UX Designer', 'QA Engineer'];

/** 9. Apply for Jobs: portfolio and certificate attached, applications go out. */
const ApplyScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c9w" c={['#DCEEFB', '#F6FBFF']} />
    <Bokeh seed={44} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M${420 + i * 220} 0 L${520 + i * 220} 60`} stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    ))}
    <path d="M430 410 L640 410 L652 540 L418 540 Z" fill="#0B1A33" />
    <rect x={440} y={420} width={202} height={110} rx={4} fill="#F8FCFF" />
    <AbMark x={450} y={428} s={0.45} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={452} y={458 + i * 22} width={110} height={8} rx={4} fill="#E2E8F0" />
        <rect x={590} y={455 + i * 22} width={40} height={14} rx={7} fill={i === 0 ? '#10B981' : '#0EA5E9'} />
      </g>
    ))}
    <motion.g {...fadeIn(b + 0.2, 0.6)}>
      <rect x={560} y={96} width={372} height={286} rx={18} fill="#FFFFFF" fillOpacity={0.92} stroke="#BAE6FD" strokeWidth={2} style={{ filter: 'drop-shadow(0 24px 40px rgba(11,26,51,0.18))' }} />
      <AbMark x={580} y={114} s={0.7} />
      <Wordmark x={616} y={134} size={15} />
      <text x={580} y={176} fontSize={14} fontWeight={700} fill="#0B1A33">
        Open roles
      </text>
    </motion.g>
    <Chip x={792} y={128} w={104} text="Portfolio" delay={b + 0.5} />
    <Chip x={862} y={172} w={112} text="Certificate" delay={b + 0.7} />
    {roles.map((t, i) => {
      const y = 200 + i * 44;
      const d = b + 1.1 + i * 0.55;
      return (
        <motion.g key={t} {...fadeIn(b + 0.4 + i * 0.1)}>
          <rect x={578} y={y} width={336} height={36} rx={10} fill="#F8FCFF" stroke="#E0F2FE" strokeWidth={1.5} />
          <circle cx={598} cy={y + 18} r={11} fill="#E0F2FE" />
          <Code2 x={591} y={y + 11} width={14} height={14} stroke="#0284C7" strokeWidth={2} />
          <text x={618} y={y + 23} fontSize={13} fontWeight={600} fill="#0B1A33">
            {t}
          </text>
          <rect x={826} y={y + 7} width={76} height={22} rx={11} fill="#0EA5E9" />
          <text x={864} y={y + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#FFFFFF">
            Apply
          </text>
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: d, duration: 0.25 }}>
            <rect x={826} y={y + 7} width={76} height={22} rx={11} fill="#10B981" />
            <text x={870} y={y + 22} textAnchor="middle" fontSize={11.5} fontWeight={700} fill="#FFFFFF">
              Applied
            </text>
            <path d={`M834 ${y + 18} l4 4 l7 -8`} fill="none" stroke="#FFFFFF" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </motion.g>
      );
    })}
    <At x={350} y={668} s={2.1}>
      <Back look={girl} />
    </At>
  </g>
);

const panelLeft: Look = { ...mentor, top: '#1E293B', topShade: '#0F172A' };
const panelRight: Look = { ...mentorF, top: '#475569', topShade: '#334155', style: 'bun' };

/** 10. Face Interviews: she walks the panel through code she actually wrote. */
const InterviewScene: React.FC<{ b: number }> = ({ b }) => (
  <g>
    <Wall id="c10w" c={['#E8F2FA', '#F8FBFE']} />
    <rect x={250} y={40} width={250} height={420} fill="#EAD9C4" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M${270 + i * 48} 40 V460`} stroke="#DCC6AB" strokeWidth={3} />
    ))}
    <rect x={500} y={40} width={460} height={420} fill="#DDEEFA" />
    <rect x={500} y={190} width={460} height={40} fill="#FFFFFF" opacity={0.7} />
    {[620, 780].map((x) => (
      <path key={x} d={`M${x} 40 V460`} stroke="#FFFFFF" strokeWidth={6} />
    ))}
    {[430, 680].map((x) => (
      <g key={x}>
        <path d={`M${x} 0 V50`} stroke="#334155" strokeWidth={2} />
        <rect x={x - 46} y={50} width={92} height={10} rx={5} fill="#0B1A33" />
        <motion.ellipse cx={x} cy={64} rx={60} ry={10} fill="#FFF3C4" {...fadeIn(b, 0.8)} />
      </g>
    ))}
    <At x={600} y={530} s={1.48}>
      <Front look={girlBlazer} pose="rest" expr="happy" />
    </At>
    <Desk y={480} tone="grey" />
    <rect x={520} y={490} width={110} height={10} rx={3} fill="#FFFFFF" transform="rotate(-3 575 495)" />
    <LaptopBack x={770} y={420} w={130} h={84} mark={false} />
    <At x={300} y={720} s={2.05}>
      <Back look={panelLeft} />
    </At>
    <At x={930} y={730} s={2.05}>
      <Back look={panelRight} />
    </At>
    <Bubble x={520} y={196} icon={Code2} delay={b + 0.5} tail={1} />
    <Bubble x={760} y={250} icon={ThumbsUp} delay={b + 1.6} tail={-1} tone="mint" />
  </g>
);

/** 11. Hired: the offer letter lands. */
const HiredScene: React.FC<{ b: number }> = ({ b }) => {
  const r = seeded(51);
  const confetti = Array.from({ length: 20 }, (_, i) => ({
    dx: (r() - 0.5) * 320,
    dy: -40 - r() * 140,
    rot: r() * 360,
    c: ['#38BDF8', '#FCD34D', '#34D399', '#F472B6', '#0EA5E9'][i % 5],
  }));
  return (
    <g>
      <Wall id="c11w" c={['#9ED6F7', '#EAF7FE']} />
      <rect x={300} y={130} width={420} height={330} fill="#E4F1FA" />
      {Array.from({ length: 6 }, (_, c) =>
        Array.from({ length: 4 }, (_, rr) => <rect key={`${c}-${rr}`} x={320 + c * 66} y={150 + rr * 70} width={48} height={48} rx={3} fill="#CFE6F6" />),
      )}
      {[
        [250, 380, 90],
        [330, 420, 70],
        [900, 360, 110],
        [820, 430, 80],
      ].map(([x, y, rr], i) => (
        <g key={i}>
          <rect x={x - 6} y={y} width={12} height={160} fill="#8B6B4E" />
          <circle cx={x} cy={y} r={rr} fill={i % 2 ? '#4ADE80' : '#22C55E'} opacity={0.85} />
        </g>
      ))}
      <rect y={500} width={SCENE_W} height={100} fill="#E9F4EC" />
      <motion.g {...fadeIn(b + 0.6, 0.8)}>
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <path
              key={i}
              d={`M${500 + Math.cos(a) * 150} ${330 + Math.sin(a) * 150} L${500 + Math.cos(a) * 230} ${330 + Math.sin(a) * 230}`}
              stroke="#FFFFFF"
              strokeWidth={10}
              strokeLinecap="round"
              opacity={0.45}
            />
          );
        })}
      </motion.g>
      <At x={500} y={612} s={1.75}>
        <Front look={girl} pose="cheer" expr="joy" phone />
      </At>
      <g transform="translate(780 258) rotate(-5)">
        <motion.g {...pop(b + 0.6, 0.3)}>
          <rect x={-128} y={-104} width={256} height={208} rx={18} fill="#FFFFFF" fillOpacity={0.94} stroke="#BAE6FD" strokeWidth={2.5} style={{ filter: 'drop-shadow(0 24px 40px rgba(11,26,51,0.2))' }} />
          <rect x={-108} y={-84} width={40} height={40} rx={10} fill="#E0F2FE" />
          <FileText x={-100} y={-76} width={24} height={24} stroke="#0284C7" strokeWidth={2} />
          <text x={-56} y={-56} fontSize={22} fontWeight={800} fill="#0B1A33">
            Offer Letter
          </text>
          {[150, 200, 120].map((w, i) => (
            <rect key={i} x={-108} y={-24 + i * 16} width={w} height={7} rx={3.5} fill={i === 1 ? '#BAE6FD' : '#E2E8F0'} />
          ))}
          <Check x={0} y={62} r={24} delay={b + 1.3} />
          {[-1, 1].map((side) => (
            <motion.path key={side} d={`M${side * 36} 50 l${side * 14} -8 M${side * 38} 66 l${side * 16} 2`} stroke="#FCD34D" strokeWidth={3.5} strokeLinecap="round" {...draw(b + 1.6, 0.3)} />
          ))}
        </motion.g>
      </g>
      <g transform="translate(780 258)">
        {confetti.map((c, i) => (
          <motion.rect
            key={i}
            width={7}
            height={11}
            rx={1.5}
            fill={c.c}
            initial={{ x: 0, y: 0, opacity: 0, rotate: 0 }}
            animate={{ x: c.dx, y: [0, c.dy, c.dy + 240], opacity: [0, 1, 0], rotate: c.rot }}
            transition={{ duration: 2.4, delay: b + 1.4, ease: 'easeOut', times: [0, 0.35, 1] }}
          />
        ))}
      </g>
      <Sparkle x={360} y={180} delay={b + 1} />
    </g>
  );
};

/** 12. Build a Career: the city she is ready to build. */
const CareerScene: React.FC<{ b: number }> = ({ b }) => {
  const r = seeded(63);
  const far = Array.from({ length: 22 }, (_, i) => ({ x: 230 + i * 34 + r() * 8, w: 26 + r() * 14, h: 120 + r() * 170 }));
  const mid = Array.from({ length: 12 }, (_, i) => ({ x: 236 + i * 64, w: 46 + r() * 20, h: 140 + r() * 140 }));
  return (
    <g>
      <defs>
        <linearGradient id="c12s" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7CC4F0" />
          <stop offset="0.6" stopColor="#D5ECFB" />
          <stop offset="1" stopColor="#FFE7C7" />
        </linearGradient>
        <radialGradient id="c12g">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#FFF4DC" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFE7C7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="c12t" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0B2A4A" />
          <stop offset="1" stopColor="#1D5A8C" />
        </linearGradient>
        <pattern id="c12w" width="10" height="14" patternUnits="userSpaceOnUse">
          <rect x="2" y="3" width="5" height="7" rx="1" fill="#FFFFFF" opacity="0.55" />
        </pattern>
      </defs>
      <rect width={SCENE_W} height={SCENE_H} fill="url(#c12s)" />
      <motion.circle cx={640} r={190} fill="url(#c12g)" initial={{ cy: 470 }} animate={{ cy: 400 }} transition={{ duration: 3, delay: b, ease: [0.22, 0.8, 0.3, 1] }} />
      {far.map((f, i) => (
        <rect key={i} x={f.x} y={470 - f.h} width={f.w} height={f.h} fill="#C3DDF0" />
      ))}
      {mid.map((m, i) => (
        <g key={i}>
          <rect x={m.x} y={480 - m.h} width={m.w} height={m.h} fill="#8FBFE2" />
          <rect x={m.x + 3} y={486 - m.h} width={m.w - 6} height={m.h - 10} fill="url(#c12w)" />
        </g>
      ))}
      <path d="M592 480 V90 L660 56 L728 90 V480 Z" fill="url(#c12t)" />
      <path d="M660 56 V20" stroke="#0B2A4A" strokeWidth={3} />
      <rect x={604} y={110} width={112} height={360} fill="url(#c12w)" opacity={0.35} />
      <Typed id="c12a" x={598} y={140} w={124} h={32} delay={b + 0.8} duration={0.7}>
        <text x={660} y={164} textAnchor="middle" fontSize={26} fontWeight={800} fill="#FFFFFF" letterSpacing={1}>
          BUILD
        </text>
      </Typed>
      <Typed id="c12b" x={598} y={176} w={124} h={30} delay={b + 1.5} duration={0.8}>
        <text x={660} y={198} textAnchor="middle" fontSize={18} fontWeight={800} fill="#7DD3FC" letterSpacing={0.5}>
          YOUR FUTURE
        </text>
      </Typed>
      <Typed id="c12c" x={598} y={212} w={124} h={20} delay={b + 2.3} duration={0.6}>
        <text x={660} y={226} textAnchor="middle" fontSize={9.5} fontWeight={700} fill="#E0F2FE" letterSpacing={1.5}>
          WITH AB TECHSOL
        </text>
      </Typed>
      {Array.from({ length: 14 }, (_, i) => (
        <circle key={i} cx={240 + i * 56} cy={470 + (i % 3) * 8} r={30 + (i % 4) * 6} fill={i % 2 ? '#22C55E' : '#16A34A'} opacity={0.9} />
      ))}
      <rect y={500} width={SCENE_W} height={100} fill="#EEF4EA" />
      <path d="M0 540 H960" stroke="#FFFFFF" strokeWidth={4} strokeDasharray="30 22" />
      <At x={392} y={662} s={2.05}>
        <Back look={girl} />
      </At>
      <Sparkle x={540} y={120} s={0.8} delay={b + 2.4} />
      <Sparkle x={820} y={160} delay={b + 2.6} />
    </g>
  );
};

export const scenes = [
  ConfusedScene,
  DiscoverScene,
  CounsellingScene,
  LearnScene,
  PracticeScene,
  ProjectsScene,
  ClarifyScene,
  CommunicationScene,
  ApplyScene,
  InterviewScene,
  HiredScene,
  CareerScene,
];
