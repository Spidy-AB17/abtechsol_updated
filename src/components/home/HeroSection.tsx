import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Bug,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Code2,
  FlaskConical,
  Headphones,
  LifeBuoy,
  Lightbulb,
  LucideIcon,
  Map,
  MousePointer2,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PageId } from '../../types';
import { btnOutline, btnPrimary, Eyebrow, spring } from '../common/ui';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenEstimator: () => void;
}

const headline = [{ text: 'Your Vision.' }, { text: 'Our Technology.' }, { text: 'Real Results.', accent: true }];

const journey: { icon: LucideIcon; label: string; text: string }[] = [
  { icon: Lightbulb, label: 'Idea', text: 'Bring a problem, a goal or a rough sketch. That is enough to start.' },
  { icon: Search, label: 'Discover', text: 'We map your users, workflows and bottlenecks in focused sessions.' },
  { icon: Map, label: 'Plan', text: 'Scope, milestones and a clear estimate, signed off before we build.' },
  { icon: PenTool, label: 'Design', text: 'Wireframes and clickable prototypes you approve before any code.' },
  { icon: Code2, label: 'Build', text: 'Clean, typed, reviewed code with weekly demos you can click through.' },
  { icon: FlaskConical, label: 'Test', text: 'Automated tests, device checks and a security review before release.' },
  { icon: Rocket, label: 'Launch', text: 'Deployed to fast, secure hosting with analytics and SEO in place.' },
  { icon: LifeBuoy, label: 'Support', text: 'Monitoring, fixes and updates so it keeps running smoothly.' },
  { icon: TrendingUp, label: 'Grow', text: 'New features and scale as your business, or your career, grows.' },
];

/** Dhee's journey timing: walker, progress line and scenery all travel on the same 900ms curve. */
const journeyEase = { duration: 0.9, ease: [0.22, 0.8, 0.3, 1] as const };

/* ------------------------------------------------------------------ */
/* Scene: an original side-scrolling city that our builder walks through */
/* ------------------------------------------------------------------ */

const W = 960;
const H = 600;
const FEET = 522; // where the builder stands, on the road
const FLOOR = 496; // where props stand, the back edge of the road
const HERO_X = 330;

// Seeded so the city is the same on every visit.
const city = (() => {
  let s = 11;
  const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  const far: { x: number; w: number; h: number }[] = [];
  const near: { x: number; w: number; h: number }[] = [];
  for (let x = -40; x < 1400; ) {
    const w = 46 + r() * 56;
    far.push({ x, w, h: 110 + r() * 170 });
    x += w + 6 + r() * 12;
  }
  for (let x = -20; x < 1800; ) {
    const w = 40 + r() * 50;
    near.push({ x, w, h: 50 + r() * 70 });
    x += w + 60 + r() * 90;
  }
  return { far, near };
})();

const pop = (delay: number, bounce = 0.35) => ({
  initial: { scale: 0.35, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { type: 'spring' as const, bounce, duration: 0.7, delay },
});

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: -14 },
  animate: { opacity: 1, y: 0 },
  transition: { ...spring, delay },
});

const draw = (delay: number, duration = 0.8) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: { pathLength: { duration, delay, ease: 'easeInOut' as const }, opacity: { duration: 0.01, delay } },
});

const card = { fill: '#FFFFFF', stroke: '#BAE6FD', strokeWidth: 2.5 };
const label = { fontSize: 14, fontWeight: 600, fill: '#0B1A33' } as const;
const CLOUD = 'M-60 32 Q-88 32 -84 6 Q-80 -18 -56 -18 Q-52 -50 -20 -48 Q2 -68 28 -52 Q60 -58 66 -26 Q90 -20 86 6 Q82 34 56 32 Z';

/** A round badge with a lucide icon, used across scenes. */
const Badge: React.FC<{ x: number; y: number; icon: LucideIcon; delay: number; tone?: 'sky' | 'mint' | 'rose' }> = ({
  x,
  y,
  icon: I,
  delay,
  tone = 'sky',
}) => {
  const c = { sky: ['#FFFFFF', '#BAE6FD', '#0284C7'], mint: ['#ECFDF5', '#6EE7B7', '#059669'], rose: ['#FFF1F2', '#FDA4AF', '#E11D48'] }[tone];
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g {...pop(delay)}>
        <circle r={30} fill={c[0]} stroke={c[1]} strokeWidth={2.5} />
        <I x={-15} y={-15} width={30} height={30} stroke={c[2]} strokeWidth={1.9} />
      </motion.g>
    </g>
  );
};

const Sparkle: React.FC<{ x: number; y: number; s?: number; delay: number }> = ({ x, y, s = 1, delay }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <motion.path d="M0 -12 Q2 -2 12 0 Q2 2 0 12 Q-2 2 -12 0 Q-2 -2 0 -12 Z" fill="#FCD34D" {...pop(delay, 0.5)} />
  </g>
);

const IdeaScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <motion.circle cx={372} cy={318} r={5} {...card} {...pop(b)} />
    <motion.circle cx={394} cy={292} r={8} {...card} {...pop(b + 0.08)} />
    <g transform="translate(500 226)">
      <motion.g {...pop(b + 0.16)}>
        <path d={CLOUD} {...card} />
        <motion.circle
          r={30}
          fill="#FDE68A"
          initial={{ opacity: 0.3 }}
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', delay: b + 0.6 }}
        />
        <Lightbulb x={-20} y={-22} width={40} height={40} stroke="#0284C7" strokeWidth={1.8} />
      </motion.g>
    </g>
    <g transform="translate(660 150) scale(0.62)">
      <motion.g {...pop(b + 0.32)}>
        <path d={CLOUD} {...card} strokeWidth={3.5} />
        <Sparkles x={-22} y={-24} width={44} height={44} stroke="#0EA5E9" strokeWidth={1.8} />
      </motion.g>
    </g>
    <Badge x={720} y={300} icon={PenTool} delay={b + 0.46} />
    <Sparkle x={590} y={140} s={0.8} delay={b + 0.6} />
  </>
);

const notes = [
  { x: 572, y: 262, r: -4, c: '#FEF3C7' },
  { x: 666, y: 258, r: 3, c: '#E0F2FE' },
  { x: 760, y: 264, r: -2, c: '#DCFCE7' },
  { x: 604, y: 336, r: 2, c: '#FCE7F3' },
  { x: 712, y: 340, r: -3, c: '#E0F2FE' },
];

const DiscoverScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: b }}>
      <path d={`M574 400 L552 ${FLOOR} M766 400 L788 ${FLOOR} M670 400 L670 ${FLOOR}`} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
      <rect x={520} y={196} width={300} height={212} rx={14} {...card} />
      <text x={544} y={224} {...label}>
        User research
      </text>
    </motion.g>
    {notes.map((n, i) => (
      <g key={i} transform={`translate(${n.x} ${n.y}) rotate(${n.r})`}>
        <motion.g {...pop(b + 0.15 + i * 0.1)}>
          <rect x={-34} y={-26} width={68} height={52} rx={6} fill={n.c} />
          <rect x={-24} y={-13} width={44} height={4} rx={2} fill="#94A3B8" opacity={0.55} />
          <rect x={-24} y={-3} width={32} height={4} rx={2} fill="#94A3B8" opacity={0.55} />
          <rect x={-24} y={7} width={38} height={4} rx={2} fill="#94A3B8" opacity={0.35} />
        </motion.g>
      </g>
    ))}
    <motion.g
      initial={{ opacity: 0, x: 560, y: 300 }}
      animate={{ opacity: 1, x: [560, 720, 640], y: [300, 330, 296] }}
      transition={{ duration: 2.6, delay: b + 0.8, ease: 'easeInOut', opacity: { duration: 0.3, delay: b + 0.8 } }}
    >
      <circle r={26} fill="rgba(255,255,255,0.5)" stroke="#0284C7" strokeWidth={6} />
      <line x1={19} y1={19} x2={44} y2={44} stroke="#0284C7" strokeWidth={9} strokeLinecap="round" />
    </motion.g>
  </>
);

const PlanScene: React.FC<{ b: number }> = ({ b }) => {
  const cols = [
    { x: 522, t: 'To do' },
    { x: 644, t: 'Doing' },
    { x: 766, t: 'Done' },
  ];
  const cards = [
    { c: 0, y: 236 },
    { c: 0, y: 282 },
    { c: 0, y: 328 },
    { c: 1, y: 236 },
    { c: 2, y: 236 },
  ];
  return (
    <>
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: b }}>
        <rect x={500} y={180} width={378} height={260} rx={16} {...card} />
        {cols.map((c) => (
          <text key={c.t} x={c.x + 8} y={216} fontSize={13} fontWeight={600} fill="#64748B">
            {c.t}
          </text>
        ))}
        <path d="M633 200 V420 M755 200 V420" stroke="#E0F2FE" strokeWidth={2} />
      </motion.g>
      {cards.map((k, i) => (
        <motion.g key={i} {...fadeUp(b + 0.2 + i * 0.12)}>
          <rect x={cols[k.c].x} y={k.y} width={104} height={36} rx={8} fill="#F8FCFF" stroke="#E0F2FE" strokeWidth={2} />
          <rect x={cols[k.c].x + 10} y={k.y + 11} width={60} height={5} rx={2.5} fill="#94A3B8" opacity={0.6} />
          <rect x={cols[k.c].x + 10} y={k.y + 21} width={40} height={5} rx={2.5} fill="#94A3B8" opacity={0.35} />
        </motion.g>
      ))}
      {/* A task moves from Doing to Done */}
      <motion.g
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: [0, 0, 122] }}
        transition={{ duration: 2, delay: b + 0.8, times: [0, 0.5, 1], ease: 'easeInOut', opacity: { duration: 0.3, delay: b + 0.8 } }}
      >
        <rect x={644} y={282} width={104} height={36} rx={8} fill="#E0F2FE" stroke="#7DD3FC" strokeWidth={2} />
        <rect x={654} y={293} width={56} height={5} rx={2.5} fill="#0284C7" opacity={0.7} />
        <rect x={654} y={303} width={36} height={5} rx={2.5} fill="#0284C7" opacity={0.4} />
      </motion.g>
      <Badge x={880} y={178} icon={CalendarCheck} delay={b + 0.5} />
    </>
  );
};

const DesignScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: b }}>
      <rect x={510} y={172} width={360} height={262} rx={14} {...card} />
      <path d="M512 202 H868" stroke="#E0F2FE" strokeWidth={2} />
      <circle cx={532} cy={187} r={5} fill="#FCA5A5" />
      <circle cx={548} cy={187} r={5} fill="#FCD34D" />
      <circle cx={564} cy={187} r={5} fill="#86EFAC" />
    </motion.g>
    <motion.rect x={530} y={218} width={320} height={84} rx={10} fill="none" stroke="#38BDF8" strokeWidth={2} {...draw(b + 0.2)} />
    <motion.line x1={548} y1={240} x2={700} y2={240} stroke="#7DD3FC" strokeWidth={6} strokeLinecap="round" {...draw(b + 0.5, 0.5)} />
    <motion.line x1={548} y1={256} x2={650} y2={256} stroke="#BAE6FD" strokeWidth={5} strokeLinecap="round" {...draw(b + 0.6, 0.5)} />
    {[530, 640, 750].map((x, i) => (
      <motion.rect key={x} x={x} y={322} width={100} height={92} rx={10} fill="none" stroke="#38BDF8" strokeWidth={2} {...draw(b + 0.7 + i * 0.12, 0.6)} />
    ))}
    {/* The prototype's button: the cursor clicks it and it fills */}
    <motion.rect
      x={548}
      y={270}
      width={92}
      height={22}
      rx={11}
      stroke="#0EA5E9"
      strokeWidth={2}
      initial={{ fill: 'rgba(14,165,233,0)', opacity: 0 }}
      animate={{ fill: 'rgba(14,165,233,1)', opacity: 1 }}
      transition={{ opacity: { delay: b + 0.8, duration: 0.3 }, fill: { delay: b + 2, duration: 0.25 } }}
    />
    <g transform="translate(596 281)">
      <motion.circle
        r={16}
        fill="none"
        stroke="#0EA5E9"
        strokeWidth={2}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.8], opacity: [0.8, 0] }}
        transition={{ delay: b + 2, duration: 0.6 }}
      />
    </g>
    <motion.g
      initial={{ opacity: 0, x: 790, y: 420 }}
      animate={{ opacity: 1, x: 596, y: 282 }}
      transition={{ delay: b + 0.9, duration: 1.1, ease: [0.22, 0.8, 0.3, 1], opacity: { delay: b + 0.9, duration: 0.2 } }}
    >
      <MousePointer2 x={-2} y={-2} width={30} height={30} fill="#0B1A33" stroke="#FFFFFF" strokeWidth={1.5} />
    </motion.g>
    {['#027DBC', '#38BDF8', '#0B1A33', '#E0F2FE'].map((c, i) => (
      <motion.circle key={c} cx={900} cy={236 + i * 34} r={12} fill={c} stroke="#BAE6FD" strokeWidth={2} {...pop(b + 0.4 + i * 0.08)} />
    ))}
  </>
);

const codeRows = [
  { i: 0, w: 120, c: '#38BDF8' },
  { i: 1, w: 150, c: '#A78BFA' },
  { i: 1, w: 92, c: '#34D399' },
  { i: 2, w: 160, c: '#F472B6' },
  { i: 2, w: 104, c: '#FCD34D' },
  { i: 1, w: 128, c: '#38BDF8' },
  { i: 0, w: 56, c: '#E2E8F0' },
];

const BuildScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: b }}>
      <rect x={496} y={430} width={396} height={12} rx={4} fill="#CBD5E1" />
      <rect x={512} y={442} width={10} height={FLOOR - 442} fill="#CBD5E1" />
      <rect x={866} y={442} width={10} height={FLOOR - 442} fill="#CBD5E1" />
      <rect x={562} y={256} width={272} height={166} rx={10} fill="#0B1A33" />
      <path d="M538 422 H858 L846 430 H550 Z" fill="#94A3B8" />
      {/* Mug with steam */}
      <rect x={512} y={400} width={24} height={30} rx={5} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={2} />
      <path d="M536 408 q10 0 10 8 q0 8 -10 8" fill="none" stroke="#94A3B8" strokeWidth={2} />
    </motion.g>
    {[0, 1].map((k) => (
      <motion.path
        key={k}
        d={`M${519 + k * 10} 394 q-5 -8 0 -14 q5 -6 0 -14`}
        fill="none"
        stroke="#94A3B8"
        strokeWidth={2}
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.7, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, delay: b + 0.4 + k * 0.8 }}
      />
    ))}
    {codeRows.map((r, k) => (
      <motion.rect
        key={k}
        x={580 + r.i * 16}
        y={276 + k * 19}
        height={8}
        rx={4}
        fill={r.c}
        initial={{ width: 0 }}
        animate={{ width: r.w }}
        transition={{ duration: 0.35, delay: b + 0.25 + k * 0.22, ease: 'easeOut' }}
      />
    ))}
    <motion.rect
      x={580 + 56 + 6}
      y={276 + 6 * 19 - 1}
      width={3}
      height={10}
      fill="#E2E8F0"
      initial={{ opacity: 0 }}
      animate={{ opacity: [1, 0] }}
      transition={{ duration: 0.55, repeat: Infinity, repeatType: 'mirror', delay: b + 1.9 }}
    />
    <Badge x={880} y={250} icon={Code2} delay={b + 0.4} />
  </>
);

const TestScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: b }}>
      <rect x={520} y={182} width={292} height={252} rx={16} {...card} />
      <text x={544} y={214} {...label}>
        Test run
      </text>
      <rect x={544} y={408} width={244} height={6} rx={3} fill="#E0F2FE" />
    </motion.g>
    <motion.rect
      x={544}
      y={408}
      height={6}
      rx={3}
      fill="#10B981"
      initial={{ width: 0 }}
      animate={{ width: 244 }}
      transition={{ duration: 1.6, delay: b + 0.4, ease: 'easeInOut' }}
    />
    {[170, 140, 182, 120].map((w, i) => {
      const y = 250 + i * 40;
      const d = b + 0.45 + i * 0.35;
      return (
        <g key={i}>
          <motion.circle
            cx={556}
            cy={y}
            r={12}
            strokeWidth={2}
            initial={{ fill: '#FFFFFF', stroke: '#CBD5E1' }}
            animate={{ fill: '#10B981', stroke: '#10B981' }}
            transition={{ delay: d, duration: 0.25 }}
          />
          <motion.path d={`M550 ${y} l4 4 l8 -8`} fill="none" stroke="#FFFFFF" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" {...draw(d + 0.1, 0.3)} />
          <rect x={580} y={y - 4} width={w} height={8} rx={4} fill="#E2E8F0" />
        </g>
      );
    })}
    {/* A bug shows up, gets fixed, and a shield takes its place */}
    <g transform="translate(878 290)">
      <motion.g
        initial={{ scale: 0.35, opacity: 0 }}
        animate={{ scale: [0.35, 1, 1, 0], opacity: [0, 1, 1, 0] }}
        transition={{ duration: 2.2, delay: b + 0.2, times: [0, 0.18, 0.8, 1] }}
      >
        <circle r={30} fill="#FFF1F2" stroke="#FDA4AF" strokeWidth={2.5} />
        <Bug x={-15} y={-15} width={30} height={30} stroke="#E11D48" strokeWidth={1.9} />
      </motion.g>
    </g>
    <Badge x={878} y={290} icon={ShieldCheck} delay={b + 2.4} tone="mint" />
  </>
);

const LaunchScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <defs>
      <linearGradient id="hero-flame" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FCD34D" />
        <stop offset="1" stopColor="#FB923C" stopOpacity="0" />
      </linearGradient>
    </defs>
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: b }}>
      <rect x={690} y={FLOOR - 12} width={96} height={14} rx={3} fill="#CBD5E1" />
      <path d={`M806 ${FLOOR} V370 M806 394 H782 M806 430 H782 M806 466 H782`} stroke="#94A3B8" strokeWidth={4} strokeLinecap="round" />
    </motion.g>
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${700 + i * 19} ${FLOOR - 6 + (i % 2) * 4})`}>
        <motion.circle
          r={18}
          fill="#E2E8F0"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.4], opacity: [0.95, 0] }}
          transition={{ duration: 1.8, delay: b + 0.75 + i * 0.06, ease: 'easeOut' }}
        />
      </g>
    ))}
    <g transform={`translate(738 ${FLOOR - 14})`}>
      <motion.g
        initial={{ y: 0, opacity: 0 }}
        animate={{ y: -250, opacity: 1 }}
        transition={{ y: { delay: b + 0.95, duration: 2.2, ease: [0.5, 0, 0.2, 1] }, opacity: { delay: b, duration: 0.3 } }}
      >
        <motion.path
          d="M-12 2 Q0 46 12 2 Z"
          fill="url(#hero-flame)"
          style={{ originY: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, scaleY: [0.7, 1.15, 0.85, 1.1] }}
          transition={{ opacity: { delay: b + 0.6, duration: 0.2 }, scaleY: { duration: 0.45, repeat: Infinity, repeatType: 'mirror' } }}
        />
        <path d="M-20 -26 L-38 4 L-20 0 Z M20 -26 L38 4 L20 0 Z" fill="#0596D9" />
        <path d="M0 -112 C22 -86 26 -42 20 0 L-20 0 C-26 -42 -22 -86 0 -112 Z" fill="#FFFFFF" stroke="#0596D9" strokeWidth={2.5} />
        <circle cy={-62} r={10} fill="#BAE6FD" stroke="#0596D9" strokeWidth={2.5} />
        <path d="M-13 -92 Q0 -98 13 -92" fill="none" stroke="#0596D9" strokeWidth={2.5} />
      </motion.g>
    </g>
    <g transform="translate(570 232)">
      <motion.g {...pop(b + 2.3)}>
        <rect x={-46} y={-19} width={92} height={38} rx={19} fill="#FFFFFF" stroke="#A7F3D0" strokeWidth={2.5} />
        <motion.circle
          cx={-24}
          r={6}
          fill="#10B981"
          animate={{ scale: [1, 1.9], opacity: [0.6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, delay: b + 2.6 }}
        />
        <circle cx={-24} r={6} fill="#10B981" />
        <text x={-10} y={6} fontSize={17} fontWeight={700} fill="#065F46">
          Live
        </text>
      </motion.g>
    </g>
    <Sparkle x={640} y={150} delay={b + 1.7} />
    <Sparkle x={870} y={210} s={0.8} delay={b + 1.9} />
    <Sparkle x={900} y={130} s={0.6} delay={b + 2.1} />
  </>
);

const pulse = 'M530 304 H588 L602 276 L618 334 L634 288 L648 304 H714 L730 266 L746 340 L762 304 H822';

const SupportScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay: b }}>
      <rect x={664} y={400} width={24} height={FLOOR - 404} fill="#CBD5E1" />
      <rect x={626} y={FLOOR - 8} width={100} height={10} rx={5} fill="#CBD5E1" />
      <rect x={510} y={188} width={332} height={214} rx={16} {...card} />
      <circle cx={538} cy={216} r={6} fill="#10B981" />
      <text x={552} y={221} fontSize={13} fontWeight={600} fill="#0B1A33">
        All systems normal
      </text>
      <path d="M530 304 H822" stroke="#E0F2FE" strokeWidth={2} />
    </motion.g>
    <motion.path
      d={pulse}
      fill="none"
      stroke="#0EA5E9"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{
        pathLength: { duration: 2.2, repeat: Infinity, repeatDelay: 0.5, ease: 'linear', delay: b + 0.3 },
        opacity: { delay: b + 0.3, duration: 0.01 },
      }}
    />
    {[22, 30, 18, 34, 26, 30].map((h, i) => (
      <motion.rect
        key={i}
        x={540 + i * 46}
        y={384 - h}
        width={26}
        height={h}
        rx={4}
        fill="#BAE6FD"
        style={{ originY: 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ ...spring, delay: b + 0.4 + i * 0.07 }}
      />
    ))}
    <Badge x={884} y={236} icon={Headphones} delay={b + 0.45} />
    <g transform="translate(884 336)">
      <motion.g {...pop(b + 0.75)}>
        <path
          d="M-40 -22 H40 A16 16 0 0 1 56 -6 V6 A16 16 0 0 1 40 22 H-20 L-34 34 L-32 22 H-40 A16 16 0 0 1 -56 6 V-6 A16 16 0 0 1 -40 -22 Z"
          fill="#0EA5E9"
        />
        {[-14, 0, 14].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            r={4}
            fill="#FFFFFF"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: b + 1 + i * 0.2 }}
          />
        ))}
      </motion.g>
    </g>
  </>
);

const bars = [52, 84, 116, 156, 200];

const GrowScene: React.FC<{ b: number }> = ({ b }) => (
  <>
    <defs>
      <linearGradient id="hero-bar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0EA5E9" />
        <stop offset="1" stopColor="#7DD3FC" />
      </linearGradient>
    </defs>
    <motion.path
      d="M522 196 V440 H876"
      fill="none"
      stroke="#CBD5E1"
      strokeWidth={2.5}
      strokeLinecap="round"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: b, duration: 0.4 }}
    />
    {bars.map((h, i) => (
      <motion.rect
        key={i}
        x={546 + i * 64}
        y={440 - h}
        width={40}
        height={h}
        rx={8}
        fill="url(#hero-bar)"
        style={{ originY: 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ type: 'spring', bounce: 0.25, duration: 0.8, delay: b + 0.2 + i * 0.14 }}
      />
    ))}
    <motion.path
      d="M546 372 L610 342 L674 308 L738 268 L804 222"
      fill="none"
      stroke="#0284C7"
      strokeWidth={4}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...draw(b + 1, 0.9)}
    />
    <g transform="translate(806 220) rotate(-35)">
      <motion.path d="M-4 -10 L14 0 L-4 10 Z" fill="#0284C7" {...pop(b + 1.85, 0.4)} />
    </g>
    <Badge x={884} y={190} icon={Award} delay={b + 2} />
    <Sparkle x={620} y={196} s={0.8} delay={b + 2.1} />
    <Sparkle x={760} y={170} delay={b + 2.25} />
    <Sparkle x={880} y={300} s={0.7} delay={b + 2.4} />
  </>
);

const scenes = [IdeaScene, DiscoverScene, PlanScene, DesignScene, BuildScene, TestScene, LaunchScene, SupportScene, GrowScene];

/** Our builder: sky hoodie, laptop backpack. Origin at his feet, facing right. */
const Builder: React.FC<{ walking: boolean; arm: number }> = ({ walking, arm }) => {
  const step = walking
    ? { duration: 0.42, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const }
    : { type: 'spring' as const, bounce: 0.2, duration: 0.6 };
  const leg = (a: number) => ({ animate: { rotate: walking ? [a, -a] : 0 }, transition: step, style: { originX: 0.5, originY: 0 } });
  return (
    <>
      <ellipse cx={0} cy={3} rx={32} ry={6} fill="#0B1A33" opacity={0.1} />
      <motion.g animate={{ y: walking ? [0, -4] : 0 }} transition={walking ? { ...step, duration: 0.21 } : step}>
        {/* back leg and arm */}
        <motion.g {...leg(-22)}>
          <path d="M-4 -80 V-10" stroke="#16324F" strokeWidth={15} strokeLinecap="round" />
          <path d="M-12 -6 Q-12 -14 0 -14 Q14 -14 15 -4 Q15 1 8 1 H-8 Q-12 1 -12 -6 Z" fill="#E2E8F0" stroke="#0B1A33" strokeWidth={1.5} />
        </motion.g>
        <motion.g animate={{ rotate: walking ? [18, -18] : 10 }} transition={step} style={{ originX: 0.5, originY: 0 }}>
          <path d="M-10 -138 L-12 -94" stroke="#0369A1" strokeWidth={12} strokeLinecap="round" />
          <circle cx={-12} cy={-90} r={6} fill="#E8B48F" />
        </motion.g>
        {/* backpack */}
        <rect x={-38} y={-142} width={18} height={50} rx={7} fill="#16324F" />
        <rect x={-36} y={-128} width={14} height={14} rx={3} fill="#0EA5E9" opacity={0.5} />
        {/* front leg */}
        <motion.g {...leg(22)}>
          <path d="M6 -80 V-10" stroke="#1E3A5F" strokeWidth={15} strokeLinecap="round" />
          <path d="M-2 -6 Q-2 -14 10 -14 Q24 -14 25 -4 Q25 1 18 1 H2 Q-2 1 -2 -6 Z" fill="#FFFFFF" stroke="#0B1A33" strokeWidth={1.5} />
        </motion.g>
        {/* hoodie */}
        <path d="M-24 -82 Q-27 -138 -10 -148 H14 Q29 -140 26 -82 Z" fill="#0EA5E9" />
        <rect x={-25} y={-90} width={51} height={10} rx={5} fill="#0284C7" />
        <path d="M2 -146 V-92" stroke="#0284C7" strokeWidth={2} />
        <path d="M-12 -146 L-6 -98" stroke="#16324F" strokeWidth={4} strokeLinecap="round" />
        <path d="M6 -122 H20 V-106 H6 Z" fill="none" stroke="#0284C7" strokeWidth={2} strokeLinejoin="round" />
        {/* head */}
        <rect x={-3} y={-156} width={9} height={10} fill="#E8B48F" />
        <path d="M-20 -150 Q-14 -160 -2 -156 L-6 -146 Q-18 -142 -20 -150 Z" fill="#0284C7" />
        <circle cx={2} cy={-172} r={19} fill="#F2C6A0" />
        <path d="M-17 -170 Q-19 -194 2 -193 Q22 -193 21 -176 Q14 -184 4 -182 Q-4 -178 -9 -168 Z" fill="#1F2937" />
        <circle cx={-6} cy={-170} r={4.5} fill="#E8B48F" />
        <circle cx={12} cy={-172} r={2.2} fill="#0B1A33" />
        <circle cx={14} cy={-164} r={3} fill="#FDA4AF" opacity={0.6} />
        <path d="M7 -161 Q11 -157 16 -160" fill="none" stroke="#0B1A33" strokeWidth={1.6} strokeLinecap="round" />
        {/* front arm: swings while walking, gestures at each stage otherwise */}
        <motion.g animate={{ rotate: walking ? [-20, 20] : arm }} transition={step} style={{ originX: 0.5, originY: 0 }}>
          <path d="M14 -138 L16 -94" stroke="#0284C7" strokeWidth={14} strokeLinecap="round" />
          <path d="M14 -138 L16 -94" stroke="#0EA5E9" strokeWidth={10} strokeLinecap="round" />
          <circle cx={16} cy={-89} r={6.5} fill="#F2C6A0" />
        </motion.g>
      </motion.g>
    </>
  );
};

// How the builder's front arm gestures at each stage (negative = raised forward).
const arms = [-150, -78, -62, -84, -46, -70, -158, -66, -150];

const JourneyScene: React.FC<{ index: number; dir: 1 | -1; walking: boolean; base: number }> = ({ index, dir, walking, base }) => {
  const reduce = useReducedMotion();
  const t = index / (journey.length - 1);
  const Stage = scenes[index];
  const move = reduce ? { duration: 0 } : journeyEase;
  const grow = index === journey.length - 1;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="absolute inset-0 w-full h-full" aria-hidden>
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFEBFC" />
          <stop offset="0.6" stopColor="#EAF6FE" />
          <stop offset="1" stopColor="#F7FCFF" />
        </linearGradient>
        <radialGradient id="hero-sun">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#FFFFFF" stopOpacity="0.9" />
          <stop offset="1" stopColor="#BAE6FD" stopOpacity="0" />
        </radialGradient>
        <pattern id="hero-win" width="14" height="18" patternUnits="userSpaceOnUse">
          <rect x="4" y="5" width="6" height="8" rx="1" fill="#FFFFFF" opacity="0.85" />
        </pattern>
        <pattern id="hero-win-lit" width="14" height="18" patternUnits="userSpaceOnUse">
          <rect x="4" y="5" width="6" height="8" rx="1" fill="#FDE68A" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#hero-sky)" />

      {/* The sun arcs across the sky from Idea to Grow */}
      <motion.circle r={70} fill="url(#hero-sun)" initial={false} animate={{ cx: 120 + t * 720, cy: 250 - Math.sin(Math.PI * t) * 150 }} transition={move} />

      {/* Clouds, far city and near city scroll at different speeds as the builder walks */}
      <motion.g initial={false} animate={{ x: -index * 18 }} transition={move} fill="#FFFFFF" opacity={0.9}>
        <path d="M160 120 q10 -26 40 -18 q16 -22 44 -6 q30 -4 30 20 z" />
        <path d="M620 82 q8 -20 32 -14 q14 -18 36 -4 q24 -2 24 16 z" />
        <path d="M980 140 q10 -26 40 -18 q16 -22 44 -6 q30 -4 30 20 z" />
      </motion.g>
      <motion.g initial={false} animate={{ x: -index * 40 }} transition={move}>
        {city.far.map((c, i) => (
          <g key={i}>
            <rect x={c.x} y={FLOOR - c.h} width={c.w} height={c.h} fill="#DDF0FC" stroke="#C4E5F9" strokeWidth={1.5} />
            <rect x={c.x + 4} y={FLOOR - c.h + 8} width={c.w - 8} height={c.h - 16} fill="url(#hero-win)" />
          </g>
        ))}
        {/* At Grow the whole city lights up */}
        <motion.g initial={false} animate={{ opacity: grow ? 1 : 0 }} transition={{ duration: 1.2, delay: grow ? base + 0.6 : 0 }}>
          {city.far.map((c, i) => (
            <rect key={i} x={c.x + 4} y={FLOOR - c.h + 8} width={c.w - 8} height={c.h - 16} fill="url(#hero-win-lit)" />
          ))}
        </motion.g>
      </motion.g>
      <motion.g initial={false} animate={{ x: -index * 90 }} transition={move}>
        {city.near.map((c, i) => (
          <g key={i}>
            <rect x={c.x} y={FLOOR - c.h} width={c.w} height={c.h} rx={4} fill="#CDE8FA" />
            <circle cx={c.x + c.w + 24} cy={FLOOR - 26} r={20} fill="#BFE3F8" />
            <rect x={c.x + c.w + 22} y={FLOOR - 10} width={4} height={10} fill="#A5D5F2" />
          </g>
        ))}
      </motion.g>

      {/* Road */}
      <rect x={0} y={FLOOR} width={W} height={H - FLOOR} fill="#F5FBFF" />
      <rect x={0} y={FLOOR} width={W} height={52} fill="#E6F3FC" />
      <path d={`M0 ${FLOOR} H${W}`} stroke="#BAE6FD" strokeWidth={2} />
      <motion.g initial={false} animate={{ x: -index * 150 }} transition={move}>
        {Array.from({ length: 36 }, (_, i) => (
          <rect key={i} x={i * 70} y={FLOOR + 24} width={34} height={4} rx={2} fill="#FFFFFF" />
        ))}
      </motion.g>

      {/* Stage props: the old stage fades while the builder walks, the new one pops in */}
      <AnimatePresence initial>
        <motion.g key={index} initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.35 } }}>
          <Stage b={base} />
        </motion.g>
      </AnimatePresence>

      {/* The builder walks in on first view, then stays put while the world scrolls past */}
      <motion.g initial={reduce ? false : { x: -140 }} animate={{ x: HERO_X }} transition={{ duration: 1.6, ease: [0.25, 0.7, 0.35, 1] }}>
        <g transform={`translate(0 ${FEET})`}>
          <motion.g initial={false} animate={{ scaleX: dir }} transition={{ duration: 0.2 }}>
            <Builder walking={walking} arm={arms[index]} />
          </motion.g>
        </g>
      </motion.g>
    </svg>
  );
};

/** Tiny version of the builder that walks along the journey bar. */
const MiniBuilder = () => (
  <svg viewBox="0 0 24 30" className="w-5 h-6" aria-hidden>
    <path d="M9.5 21 L9 28 M14.5 21 L15 28" stroke="#1E3A5F" strokeWidth="3" strokeLinecap="round" />
    <path d="M6 22 Q5.5 13 9 11.5 H15 Q18.5 13 18 22 Z" fill="#0EA5E9" />
    <circle cx="12" cy="7" r="4.6" fill="#F2C6A0" />
    <path d="M7.6 6.8 Q7.2 2 12 2 Q16.6 2 16.4 6 Q14.6 4.4 12.4 4.6 Q9.8 5 7.6 6.8 Z" fill="#1F2937" />
  </svg>
);

/** Bottom bar: every step of the journey, clickable, with arrows and a progress line. */
const JourneyBar: React.FC<{ index: number; onSelect: (i: number) => void }> = ({ index, onSelect }) => {
  const arrow =
    'shrink-0 w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-600 flex items-center justify-center shadow-sm hover:text-[#027DBC] hover:border-[#0596D9] active:scale-95 transition cursor-pointer';
  return (
    <div className="relative mt-6 z-10 flex items-center gap-1 sm:gap-2 rounded-[28px] bg-white border border-slate-200/80 shadow-[0_24px_60px_-30px_rgba(11,26,51,0.35)] px-2 sm:px-3">
      <button type="button" aria-label="Previous journey step" className={arrow} onClick={() => onSelect((index - 1 + journey.length) % journey.length)}>
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div className="flex-1 min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ol className="relative min-w-[720px] grid grid-cols-9 px-2 pt-11 pb-4" aria-label="Project journey">
          <span aria-hidden className="absolute left-[calc(100%/18+8px)] right-[calc(100%/18+8px)] top-[61px] h-[2px] bg-[#E0F2FE]" />
          <motion.span
            aria-hidden
            className="absolute left-[calc(100%/18+8px)] right-[calc(100%/18+8px)] top-[61px] h-[2px] bg-[#0EA5E9] origin-left shadow-[0_0_10px_rgba(56,189,248,0.9)]"
            initial={false}
            animate={{ scaleX: index / (journey.length - 1) }}
            transition={journeyEase}
          />
          {journey.map(({ icon: Icon, label: name }, i) => {
            const active = i === index;
            const done = i < index;
            return (
              <li key={name} className="relative flex justify-center">
                <button
                  type="button"
                  onClick={() => onSelect(i)}
                  aria-current={active ? 'step' : undefined}
                  className="group flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`relative w-9 h-9 rounded-full flex items-center justify-center border transition-[color,background-color,border-color,translate,box-shadow] duration-300 group-focus-visible:ring-2 group-focus-visible:ring-[#0596D9] group-focus-visible:ring-offset-2 ${
                      active
                        ? 'border-transparent text-white'
                        : done
                          ? 'border-[#0596D9] bg-[#F0F9FF] text-[#0596D9] shadow-[0_7px_18px_rgba(19,34,64,0.1)] group-hover:-translate-y-0.5'
                          : 'border-slate-200 bg-white text-slate-500 shadow-[0_7px_18px_rgba(19,34,64,0.1)] group-hover:-translate-y-0.5 group-hover:shadow-[0_9px_22px_rgba(19,34,64,0.16)] group-hover:border-[#0596D9] group-hover:text-[#0596D9]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="journey-dot"
                        transition={journeyEase}
                        className="absolute -inset-1 rounded-full bg-[#027DBC] shadow-[0_0_0_5px_rgba(14,165,233,0.16),0_8px_18px_-8px_rgba(2,125,188,0.9)]"
                      />
                    )}
                    {active && (
                      <motion.span layoutId="journey-walker" aria-hidden transition={journeyEase} className="absolute -top-9 left-1/2 -ml-2.5">
                        <span className="block motion-safe:animate-[walker-bob_.65s_ease-in-out_infinite_alternate]">
                          <MiniBuilder />
                        </span>
                      </motion.span>
                    )}
                    <Icon className="relative w-4 h-4" />
                  </span>
                  <span className={`text-[12px] font-semibold transition-colors ${active ? 'text-[#027DBC]' : 'text-slate-600'}`}>{name}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <button type="button" aria-label="Next journey step" className={arrow} onClick={() => onSelect((index + 1) % journey.length)}>
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};

const StepCaption: React.FC<{ index: number }> = ({ index }) => {
  const step = journey[index];
  const Icon = step.icon;
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step.label}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={spring}
        className="rounded-[20px] bg-white/85 backdrop-blur-md border border-white p-4 shadow-[0_24px_50px_-28px_rgba(11,26,51,0.45)]"
      >
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-[#0EA5E9] to-[#027DBC] text-white flex items-center justify-center shadow-[0_10px_20px_-10px_rgba(2,125,188,0.8)]">
            <Icon className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Step {String(index + 1).padStart(2, '0')} of {String(journey.length).padStart(2, '0')}
            </p>
            <p className="font-display font-semibold text-lg leading-tight tracking-[-0.02em] text-[#0B1A33]">{step.label}</p>
          </div>
        </div>
        <p className="mt-2.5 text-[13.5px] leading-relaxed text-slate-600">{step.text}</p>
      </motion.div>
    </AnimatePresence>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenEstimator }) => {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  // The builder walks in on first view; after that he walks for the length of each scroll.
  const [walking, setWalking] = useState(!reduce);
  const first = useRef(true);

  useEffect(() => {
    if (reduce) {
      setWalking(false);
      return;
    }
    const t = setTimeout(() => setWalking(false), first.current ? 1600 : 900);
    return () => clearTimeout(t);
  }, [index, reduce]);

  const go = (target: number) => {
    if (target === index) return;
    first.current = false;
    setDir(target > index ? 1 : -1);
    if (!reduce) setWalking(true);
    setIndex(target);
  };

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => go((index + 1) % journey.length), 5200);
    return () => clearTimeout(t);
  });

  const select = (i: number) => {
    setAuto(false); // the visitor took control; stop auto-advancing
    go(i);
  };

  const label = journey[index].label;
  // Stage props wait for the walk-in on first view, and for the stroll between stages after that.
  const base = first.current ? 1.5 : 0.55;

  return (
    <section className="relative overflow-hidden bg-white pt-24 lg:pt-28 pb-12 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative lg:min-h-[clamp(460px,40vw,600px)] lg:flex lg:items-center">
          <div className="relative z-10 lg:w-[44%] lg:py-8">
            <Eyebrow words={['Idea', 'Build', 'Launch', 'Grow']} />
            <h1 className="mt-6 font-display font-light leading-[1.02] tracking-[-0.055em] text-[#0B1A33] text-[2.9rem] sm:text-[4rem] lg:text-[4.2rem]">
              {headline.map((line, i) => (
                <span key={line.text} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                  <motion.span
                    className={`block ${line.accent ? 'font-semibold text-[#0596D9]' : ''}`}
                    initial={{ y: '105%' }}
                    animate={{ y: 0 }}
                    transition={{ ...spring, duration: 0.9, delay: 0.1 + i * 0.12 }}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.5 }}>
              <p className="mt-6 text-[17px] leading-relaxed text-slate-600 max-w-md">
                Custom websites, web apps and software built by engineers who ship, plus mentor-led internships where students learn on real projects.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <button onClick={() => onNavigate('contact')} className={btnPrimary}>
                  Start a Project <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={() => onNavigate('internships')} className={btnOutline}>
                  Explore Internships
                </button>
              </div>
              <button
                onClick={onOpenEstimator}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC] hover:underline underline-offset-4 cursor-pointer"
              >
                Estimate your project in 2 minutes <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          </div>

          {/* Scene: a card on phones; on desktop it bleeds to the right edge and fades into the copy on its left */}
          <motion.div
            className="relative mt-10 aspect-[8/5] rounded-[26px] overflow-hidden border border-[#BAE6FD]/70 lg:mt-0 lg:aspect-auto lg:rounded-none lg:border-0 lg:absolute lg:top-0 lg:bottom-0 lg:left-[30%] lg:right-[calc(-1*max(2rem,(100vw-80rem)/2+2rem))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {/* Only the artwork fades into the page (left, top and bottom edges); the tag and caption stay crisp */}
            <div className="absolute inset-0 lg:[mask-image:linear-gradient(to_right,transparent,black_24%),linear-gradient(to_bottom,transparent,black_12%,black_90%,transparent)] lg:[mask-composite:intersect] lg:[-webkit-mask-composite:source-in]">
              <JourneyScene index={index} dir={dir} walking={walking} base={base} />
            </div>

            {/* Stage tag slides in from the right edge on every step */}
            <div className="absolute top-4 sm:top-6 right-0 z-10">
              <AnimatePresence mode="wait">
                <motion.span
                  key={label}
                  initial={{ opacity: 0, x: '115%' }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-flex items-center gap-2 pl-6 pr-5 h-9 sm:h-10 text-[13px] font-semibold text-white bg-[#027DBC] [clip-path:polygon(14px_0,100%_0,100%_100%,14px_100%,0_50%)]"
                >
                  {label}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Caption for the current step (desktop: floats over the sky) */}
            <div className="hidden lg:block absolute left-[21%] top-[5%] w-[290px]">
              <StepCaption index={index} />
            </div>
          </motion.div>
          <div className="lg:hidden mt-4" aria-live="polite">
            <StepCaption index={index} />
          </div>
        </div>
        <JourneyBar index={index} onSelect={select} />
      </div>
    </section>
  );
};
