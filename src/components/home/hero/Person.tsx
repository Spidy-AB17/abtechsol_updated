// Characters for the hero journey, drawn in SVG. Origin is at the feet, facing right; about 195 units tall.
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';

export type Look = {
  skin: string;
  skinShade: string;
  hair: string;
  style: 'ponytail' | 'short' | 'bun' | 'long';
  top: string;
  topShade: string;
  inner: string;
  bottom: string;
  shoe: string;
  bag?: boolean;
  headset?: boolean;
  glasses?: boolean;
};

/** Our lead: sky jacket, high ponytail with a sky scrunchie, crossbody laptop bag. */
export const girl: Look = {
  skin: '#D69C78',
  skinShade: '#BF8463',
  hair: '#221A22',
  style: 'ponytail',
  top: '#0EA5E9',
  topShade: '#0284C7',
  inner: '#FFFFFF',
  bottom: '#1E3A5F',
  shoe: '#FFFFFF',
  bag: true,
};

export const mentor: Look = {
  skin: '#E2AD86',
  skinShade: '#C9926B',
  hair: '#2B2B33',
  style: 'short',
  top: '#16324F',
  topShade: '#0B1A33',
  inner: '#E0F2FE',
  bottom: '#334155',
  shoe: '#0B1A33',
  glasses: true,
};

export const teammate: Look = {
  skin: '#B97A57',
  skinShade: '#A1684A',
  hair: '#1A1416',
  style: 'short',
  top: '#38BDF8',
  topShade: '#0EA5E9',
  inner: '#FFFFFF',
  bottom: '#1E293B',
  shoe: '#FFFFFF',
};

/** Interview outfit for the lead: navy blazer over a sky top. */
export const girlBlazer: Look = { ...girl, top: '#1E3A5F', topShade: '#16324F', inner: '#E0F2FE', bag: false };

export const mentorF: Look = {
  skin: '#C98E6B',
  skinShade: '#B07A58',
  hair: '#2A1C1C',
  style: 'long',
  top: '#16324F',
  topShade: '#0B1A33',
  inner: '#FFFFFF',
  bottom: '#1E293B',
  shoe: '#0B1A33',
};

export const peer: Look = {
  skin: '#E8B892',
  skinShade: '#CF9E78',
  hair: '#3B2A22',
  style: 'bun',
  top: '#7DD3FC',
  topShade: '#38BDF8',
  inner: '#FFFFFF',
  bottom: '#334155',
  shoe: '#FFFFFF',
};

export const audience: Look[] = [
  { ...teammate, top: '#1E3A5F', topShade: '#16324F' },
  { ...peer, style: 'long', hair: '#1A1416', top: '#94A3B8', topShade: '#64748B' },
  { ...mentor, glasses: false, top: '#334155', topShade: '#1E293B' },
  { ...peer, top: '#0EA5E9', topShade: '#0284C7' },
];

type Props = {
  look: Look;
  walking?: boolean;
  /** Front arm angle in degrees: 0 hangs down, negative raises it forward. */
  arm?: number;
  backArm?: number;
  typing?: boolean;
};

export const Person: React.FC<Props> = ({ look: l, walking = false, arm = 8, backArm = 10, typing = false }) => {
  const step = { duration: 0.42, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const };
  const settle = { type: 'spring' as const, bounce: 0.2, duration: 0.6 };
  const tap = { duration: 0.18, repeat: Infinity, repeatType: 'mirror' as const };
  const limb = { originX: 0.5, originY: 0 };
  const female = l.style !== 'short';
  const legW = female ? 13 : 15;
  const front = walking ? [-20, 20] : typing ? [-64, -58] : arm;
  const back = walking ? [18, -18] : typing ? [-56, -50] : backArm;

  const Shoe = ({ x, fill }: { x: number; fill: string }) => (
    <path
      d={`M${x - 8} -6 Q${x - 8} -14 ${x + 4} -14 Q${x + 18} -14 ${x + 19} -4 Q${x + 19} 1 ${x + 12} 1 H${x - 4} Q${x - 8} 1 ${x - 8} -6 Z`}
      fill={fill}
      stroke="#0B1A33"
      strokeWidth={1.5}
    />
  );

  return (
    <>
      <ellipse cx={0} cy={3} rx={32} ry={6} fill="#0B1A33" opacity={0.12} />
      <motion.g animate={{ y: walking ? [0, -4] : 0 }} transition={walking ? { ...step, duration: 0.21 } : settle}>
        {/* back leg and arm */}
        <motion.g animate={{ rotate: walking ? [-22, 22] : 0 }} transition={walking ? step : settle} style={limb}>
          <path d="M-4 -80 V-10" stroke={l.bottom} strokeWidth={legW} strokeLinecap="round" opacity={0.85} />
          <Shoe x={-4} fill={l.shoe === '#FFFFFF' ? '#E2E8F0' : l.shoe} />
        </motion.g>
        <motion.g animate={{ rotate: back }} transition={walking ? step : typing ? tap : settle} style={limb}>
          <path d="M-9 -138 L-11 -94" stroke={l.topShade} strokeWidth={female ? 11 : 12} strokeLinecap="round" />
          <circle cx={-11} cy={-90} r={6} fill={l.skinShade} />
        </motion.g>
        {/* front leg */}
        <motion.g animate={{ rotate: walking ? [22, -22] : 0 }} transition={walking ? step : settle} style={limb}>
          <path d="M6 -80 V-10" stroke={l.bottom} strokeWidth={legW} strokeLinecap="round" />
          <Shoe x={6} fill={l.shoe} />
          {l.shoe === '#FFFFFF' && <path d="M-1 -2 H24" stroke="#38BDF8" strokeWidth={2} />}
        </motion.g>
        {/* torso */}
        {female ? (
          <path d="M-21 -82 Q-24 -136 -9 -147 H13 Q26 -138 23 -82 Z" fill={l.top} />
        ) : (
          <path d="M-24 -82 Q-27 -138 -10 -149 H14 Q29 -140 26 -82 Z" fill={l.top} />
        )}
        <path d="M-3 -147 L3 -128 L9 -147 Z" fill={l.inner} />
        <rect x={female ? -22 : -25} y={-90} width={female ? 46 : 51} height={9} rx={4.5} fill={l.topShade} />
        <path d="M3 -128 V-92" stroke={l.topShade} strokeWidth={2} />
        {l.bag && (
          <>
            <path d="M-10 -146 L16 -100" stroke="#16324F" strokeWidth={3.5} strokeLinecap="round" />
            <rect x={8} y={-104} width={20} height={16} rx={4} fill="#16324F" />
            <rect x={12} y={-100} width={12} height={3} rx={1.5} fill="#38BDF8" />
          </>
        )}
        {/* hair that falls behind the head */}
        {l.style === 'ponytail' && (
          <motion.g
            animate={{ rotate: walking ? [9, -9] : [2, -2] }}
            transition={walking ? step : { duration: 2.6, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
            style={{ originX: 1, originY: 0 }}
          >
            <path d="M-11 -191 C-36 -192 -42 -168 -37 -148 C-34 -134 -29 -124 -20 -116 C-27 -136 -26 -162 -11 -180 Z" fill={l.hair} />
            <path d="M-30 -170 C-33 -156 -30 -140 -24 -130" fill="none" stroke="#FFFFFF" strokeOpacity={0.12} strokeWidth={2} />
          </motion.g>
        )}
        {l.style === 'long' && <path d="M-18 -180 Q-27 -148 -20 -122 Q-6 -118 6 -124 Q1 -150 4 -172 Z" fill={l.hair} />}
        {l.style === 'bun' && <circle cx={-9} cy={-193} r={9} fill={l.hair} />}
        {/* neck and head */}
        <rect x={-3} y={-157} width={9} height={11} fill={l.skinShade} />
        <circle cx={2} cy={-172} r={19} fill={l.skin} />
        {female ? (
          <path
            d="M-17 -168 Q-22 -197 3 -196 Q25 -195 22 -171 Q18 -181 10 -184 Q11 -175 3 -177 Q-3 -183 -9 -177 Q-13 -172 -17 -168 Z"
            fill={l.hair}
          />
        ) : (
          <path d="M-17 -170 Q-19 -194 2 -193 Q22 -193 21 -176 Q14 -184 4 -182 Q-4 -178 -9 -168 Z" fill={l.hair} />
        )}
        {l.style === 'ponytail' && <circle cx={-12} cy={-188} r={4.5} fill="#38BDF8" />}
        <circle cx={-6} cy={-170} r={4.5} fill={l.skinShade} />
        {female && <circle cx={-6} cy={-163} r={1.6} fill="#BAE6FD" />}
        {/* face */}
        <path d="M8 -180 Q12 -182.5 16.5 -180.5" fill="none" stroke={l.hair} strokeWidth={1.7} strokeLinecap="round" />
        <circle cx={12.5} cy={-173} r={2.3} fill="#0B1A33" />
        {female && <path d="M10.5 -175.6 L15.8 -177.2" stroke="#0B1A33" strokeWidth={1.4} strokeLinecap="round" />}
        <path d="M20 -170 q2.5 3 -0.5 4.5" fill="none" stroke={l.skinShade} strokeWidth={1.5} strokeLinecap="round" />
        <circle cx={14} cy={-164.5} r={3} fill="#FDA4AF" opacity={0.55} />
        <path d="M8 -161 Q12 -157.5 17 -160.5" fill="none" stroke="#0B1A33" strokeWidth={1.6} strokeLinecap="round" />
        {l.glasses && (
          <>
            <circle cx={13} cy={-173} r={5.5} fill="none" stroke="#0B1A33" strokeWidth={1.6} />
            <path d="M7.5 -174 L-3 -176" stroke="#0B1A33" strokeWidth={1.6} />
          </>
        )}
        {l.headset && (
          <>
            <path d="M-9 -186 Q2 -200 17 -190" fill="none" stroke="#0B1A33" strokeWidth={3.5} strokeLinecap="round" />
            <rect x={-12} y={-178} width={9} height={14} rx={4} fill="#0B1A33" />
            <path d="M-6 -166 Q2 -154 14 -157" fill="none" stroke="#0B1A33" strokeWidth={2.2} strokeLinecap="round" />
            <circle cx={15} cy={-157} r={2.6} fill="#38BDF8" />
          </>
        )}
        {/* front arm */}
        <motion.g animate={{ rotate: front }} transition={walking ? step : typing ? tap : settle} style={limb}>
          <path d="M13 -138 L15 -94" stroke={l.topShade} strokeWidth={female ? 13 : 14} strokeLinecap="round" />
          <path d="M13 -138 L15 -94" stroke={l.top} strokeWidth={female ? 9.5 : 10} strokeLinecap="round" />
          <circle cx={15} cy={-89} r={6.3} fill={l.skin} />
        </motion.g>
      </motion.g>
    </>
  );
};

/** Tiny version of the lead that walks along the journey bar. */
export const MiniGirl = () => (
  <svg viewBox="0 0 24 30" className="w-5 h-6" aria-hidden>
    <path d="M9.5 21 L9 28 M14.5 21 L15 28" stroke="#1E3A5F" strokeWidth="2.6" strokeLinecap="round" />
    <path d="M6.5 22 Q6 13 9.2 11.6 H14.8 Q18 13 17.5 22 Z" fill="#0EA5E9" />
    <path d="M7.4 4.6 C4 5 3.4 9 4.6 12.4 C5.2 10 6 8.4 7.8 7.2 Z" fill="#221A22" />
    <circle cx="12" cy="7" r="4.6" fill="#D69C78" />
    <path d="M7.4 6.8 Q7 1.8 12 1.8 Q16.8 1.8 16.6 6.2 Q14.8 4.2 12.6 4.6 Q10 4.4 7.4 6.8 Z" fill="#221A22" />
    <circle cx="7.6" cy="4.4" r="1.2" fill="#38BDF8" />
  </svg>
);

/* ------------------------------------------------------------------ */
/* Front and back views: waist-up, origin at the waist (0,0), head top near y -207 */
/* ------------------------------------------------------------------ */

export type Expr = 'worried' | 'happy' | 'joy' | 'focus';
export type Pose = 'think' | 'type' | 'write' | 'talk' | 'present' | 'cheer' | 'rest';
type Arm = [number, number, number, number]; // elbow x, y, hand x, y

const poses: Record<Pose, { l: Arm; r: Arm; l2?: Arm; r2?: Arm; t?: number }> = {
  think: { l: [-42, -46, -15, -140], r: [50, -46, 20, -28], r2: [50, -46, 27, -26], t: 0.5 },
  type: { l: [-50, -50, -22, -24], r: [50, -50, 22, -24], l2: [-50, -50, -22, -18], r2: [50, -50, 22, -29], t: 0.16 },
  write: { l: [-50, -48, -22, -26], r: [52, -46, 22, -22], r2: [52, -46, 31, -20], t: 0.3 },
  talk: { l: [-52, -56, -32, -86], r: [52, -56, 36, -94], l2: [-52, -56, -28, -93], r2: [54, -58, 44, -101], t: 0.7 },
  present: { l: [-48, -60, -28, -70], r: [72, -124, 108, -150], r2: [72, -126, 111, -158], t: 0.9 },
  cheer: { l: [-68, -150, -58, -206], r: [54, -62, 26, -100], l2: [-70, -160, -60, -218], t: 0.32 },
  rest: { l: [-50, -54, -14, -30], r: [50, -54, 14, -30] },
};

const armD = (sx: number, a: Arm) => `M${sx} -112 L${a[0]} ${a[1]} L${a[2]} ${a[3]}`;

const Limb: React.FC<{ sx: number; a: Arm; a2?: Arm; t?: number; l: Look; still: boolean; phase?: number; sleeve?: number }> = ({
  sx,
  a,
  a2,
  t = 0.5,
  l,
  still,
  phase = 0,
  sleeve = 14,
}) => {
  const move = a2 && !still;
  const d = armD(sx, a);
  const d2 = a2 ? armD(sx, a2) : d;
  const loop = { duration: t, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const, delay: phase };
  return (
    <>
      <motion.path d={d} animate={move ? { d: [d, d2] } : undefined} transition={loop} stroke={l.topShade} strokeWidth={sleeve + 5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path d={d} animate={move ? { d: [d, d2] } : undefined} transition={loop} stroke={l.top} strokeWidth={sleeve} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <motion.circle cx={a[2]} cy={a[3]} r={8.5} fill={l.skin} animate={move ? { cx: [a[2], a2![2]], cy: [a[3], a2![3]] } : undefined} transition={loop} />
    </>
  );
};

const PONY_FRONT = [
  'M12 -200 C40 -206 54 -178 48 -148 C46 -134 40 -124 32 -116 C40 -140 38 -170 16 -188 Z',
  'M12 -200 C42 -204 58 -176 54 -146 C52 -132 46 -122 38 -114 C44 -138 40 -170 16 -188 Z',
];

/** Waist-up, facing the viewer. */
export const Front: React.FC<{ look: Look; pose?: Pose; expr?: Expr; phone?: boolean }> = ({ look: l, pose = 'rest', expr = 'happy', phone }) => {
  const still = !!useReducedMotion();
  const p = poses[pose];
  const female = l.style !== 'short';
  const tilt = pose === 'think' ? -7 : 0;
  const eyeY = expr === 'focus' ? -165 : -167;
  const brows = {
    worried: ['M-18 -178 Q-12 -181 -5 -184', 'M5 -184 Q12 -181 18 -178'],
    happy: ['M-18 -180 Q-12 -186 -5 -182', 'M5 -182 Q12 -186 18 -180'],
    joy: ['M-18 -182 Q-12 -189 -5 -185', 'M5 -185 Q12 -189 18 -182'],
    focus: ['M-18 -182 Q-11 -185 -5 -183', 'M5 -183 Q11 -185 18 -182'],
  }[expr];
  return (
    <g>
      {/* hair behind the head */}
      {l.style === 'ponytail' && (
        <motion.path
          d={PONY_FRONT[0]}
          fill={l.hair}
          animate={still ? undefined : { d: PONY_FRONT }}
          transition={{ duration: 2.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }}
        />
      )}
      {l.style === 'long' && <path d="M-35 -172 C-42 -132 -42 -112 -32 -98 L32 -98 C42 -112 42 -132 35 -172 Z" fill={l.hair} />}
      {/* neck, torso, hood */}
      <rect x={-8} y={-142} width={16} height={24} fill={l.skinShade} />
      <path d="M-34 0 Q-38 -60 -41 -100 Q-39 -122 -16 -126 H16 Q39 -122 41 -100 Q38 -60 34 0 Z" fill={l.top} />
      <path d="M-3 -126 L0 -100 L3 -126 Z" fill={l.inner} />
      {l.style === 'long' || l.glasses ? (
        <>
          <path d="M-16 -126 L0 -96 L-10 -60 L-26 -110 Z M16 -126 L0 -96 L10 -60 L26 -110 Z" fill={l.topShade} />
          <path d="M-9 -126 L0 -100 L9 -126 Z" fill={l.inner} />
        </>
      ) : (
        <>
          <path d="M-27 -124 Q0 -100 27 -124 Q16 -135 0 -135 Q-16 -135 -27 -124 Z" fill={l.topShade} />
          <path d="M-7 -114 L-8 -90 M7 -114 L8 -92" stroke={l.inner} strokeWidth={2} strokeLinecap="round" />
        </>
      )}
      {l.bag && (
        <>
          <path d="M-28 -122 L30 -28" stroke="#16324F" strokeWidth={4} strokeLinecap="round" />
          <rect x={22} y={-40} width={26} height={22} rx={5} fill="#16324F" />
          <rect x={27} y={-34} width={16} height={3.5} rx={1.75} fill="#38BDF8" />
        </>
      )}
      {/* head */}
      <g transform={`rotate(${tilt} 0 -140)`}>
        <circle cx={-28} cy={-166} r={6} fill={l.skinShade} />
        <circle cx={28} cy={-166} r={6} fill={l.skinShade} />
        {female && (
          <>
            <circle cx={-28} cy={-158} r={2.2} fill="#38BDF8" />
            <circle cx={28} cy={-158} r={2.2} fill="#38BDF8" />
          </>
        )}
        <ellipse cx={0} cy={-168} rx={28} ry={31} fill={l.skin} />
        {female ? (
          <path d="M-31 -164 C-34 -200 -14 -210 2 -209 C22 -208 35 -196 31 -162 C29 -178 24 -187 15 -191 C5 -180 -10 -178 -22 -185 C-26 -180 -29 -173 -31 -164 Z" fill={l.hair} />
        ) : (
          <path d="M-30 -166 C-33 -200 -12 -208 2 -207 C22 -207 34 -196 30 -166 C28 -182 20 -190 8 -191 C-4 -186 -18 -189 -24 -182 C-27 -178 -29 -173 -30 -166 Z M-16 -204 L-9 -214 L-3 -205 L5 -215 L10 -205 Z" fill={l.hair} />
        )}
        {l.style === 'bun' && <circle cx={0} cy={-212} r={12} fill={l.hair} />}
        {l.style === 'ponytail' && <circle cx={15} cy={-199} r={5} fill="#38BDF8" />}
        {/* eyes */}
        {expr === 'joy' ? (
          <path d="M-15 -166 Q-11 -173 -7 -166 M7 -166 Q11 -173 15 -166" fill="none" stroke="#1E1B2E" strokeWidth={2.4} strokeLinecap="round" />
        ) : (
          [-11, 11].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={eyeY} rx={3.8} ry={expr === 'focus' ? 3.6 : 4.8} fill="#1E1B2E" />
              <circle cx={x + 1.4} cy={eyeY - 2} r={1.3} fill="#FFFFFF" />
              {female && <path d={`M${x + (x < 0 ? -4 : 4)} ${eyeY - 3} l${x < 0 ? -2.5 : 2.5} -2`} stroke="#1E1B2E" strokeWidth={1.4} strokeLinecap="round" />}
            </g>
          ))
        )}
        <path d={brows[0]} fill="none" stroke={l.hair} strokeWidth={2.4} strokeLinecap="round" />
        <path d={brows[1]} fill="none" stroke={l.hair} strokeWidth={2.4} strokeLinecap="round" />
        <path d="M-1 -160 Q1.5 -156 3 -158.5" fill="none" stroke={l.skinShade} strokeWidth={1.6} strokeLinecap="round" />
        <ellipse cx={-17} cy={-155} rx={5} ry={3} fill="#FDA4AF" opacity={0.5} />
        <ellipse cx={17} cy={-155} rx={5} ry={3} fill="#FDA4AF" opacity={0.5} />
        {expr === 'joy' ? (
          <>
            <path d="M-10 -152 Q0 -134 10 -152 Z" fill="#7F1D1D" />
            <ellipse cx={0} cy={-142} rx={4.5} ry={2.6} fill="#FB7185" />
          </>
        ) : expr === 'happy' ? (
          <path d="M-9 -151 Q0 -142 9 -151" fill="none" stroke="#7F1D1D" strokeWidth={2.2} strokeLinecap="round" />
        ) : expr === 'worried' ? (
          <path d="M-6 -147 Q0 -151 6 -147" fill="none" stroke="#7F1D1D" strokeWidth={2} strokeLinecap="round" />
        ) : (
          <path d="M-5 -149 Q0 -148 5 -149" fill="none" stroke="#7F1D1D" strokeWidth={2} strokeLinecap="round" />
        )}
        {l.glasses && <path d="M-17 -167 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M5 -167 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M-5 -168 H5" fill="none" stroke="#0B1A33" strokeWidth={1.8} />}
      </g>
      {/* arms on top of the torso */}
      <Limb sx={-36} a={p.l} a2={p.l2} t={p.t} l={l} still={still} />
      <Limb sx={36} a={p.r} a2={p.r2} t={p.t} l={l} still={still} phase={pose === 'type' ? 0.08 : 0} />
      {phone && (
        <g transform={`translate(${p.r[2]} ${p.r[3]}) rotate(-12)`}>
          <rect x={-10} y={-30} width={20} height={34} rx={4} fill="#0B1A33" />
          <rect x={-7.5} y={-27} width={15} height={26} rx={2} fill="#38BDF8" />
          <circle cx={-2} cy={2} r={7.5} fill={l.skin} />
        </g>
      )}
    </g>
  );
};

const PONY_BACK = [
  'M-8 -196 C-18 -168 -13 -140 -4 -116 C0 -108 7 -110 9 -118 C15 -142 14 -170 8 -196 Z',
  'M-8 -196 C-14 -168 -6 -140 4 -116 C8 -108 15 -112 15 -120 C19 -144 16 -170 8 -196 Z',
];

/** Seen from behind; with legs it walks away from the viewer. */
export const Back: React.FC<{ look: Look; walking?: boolean; legs?: boolean }> = ({ look: l, walking = false, legs = false }) => {
  const still = !!useReducedMotion();
  const walk = walking && !still;
  const stride = { duration: 0.36, repeat: Infinity, repeatType: 'mirror' as const, ease: 'easeInOut' as const };
  const leg = (x: number, phase: number) => {
    const a = `M${x} -4 L${x * 1.12} 84`;
    const b = `M${x} -4 L${x} 68`;
    return (
      <g>
        <motion.path d={a} animate={walk ? { d: phase ? [b, a] : [a, b] } : { d: a }} transition={walk ? stride : { duration: 0.3 }} stroke={l.bottom} strokeWidth={24} strokeLinecap="round" />
        <motion.ellipse cx={x * 1.12} cy={90} rx={13} ry={7} fill={l.shoe} stroke="#0B1A33" strokeWidth={1.5} animate={walk ? { cy: phase ? [74, 90] : [90, 74], cx: phase ? [x, x * 1.12] : [x * 1.12, x] } : { cy: 90 }} transition={walk ? stride : { duration: 0.3 }} />
      </g>
    );
  };
  const arm = (side: 1 | -1, phase: number) => {
    const a = `M${38 * side} -110 L${46 * side} -58 L${44 * side} -12`;
    const b = `M${38 * side} -110 L${42 * side} -58 L${36 * side} -16`;
    return (
      <>
        <motion.path d={a} animate={walk ? { d: phase ? [b, a] : [a, b] } : { d: a }} transition={walk ? stride : { duration: 0.3 }} stroke={l.topShade} strokeWidth={19} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <motion.path d={a} animate={walk ? { d: phase ? [b, a] : [a, b] } : { d: a }} transition={walk ? stride : { duration: 0.3 }} stroke={l.top} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  };
  return (
    <g>
      {legs && <ellipse cx={0} cy={96} rx={46} ry={8} fill="#0B1A33" opacity={0.12} />}
      <motion.g animate={walk ? { y: [0, -3] } : { y: 0 }} transition={walk ? { ...stride, duration: 0.18 } : { duration: 0.3 }}>
        {legs && (
          <>
            {leg(-15, 0)}
            {leg(15, 1)}
          </>
        )}
        <path d="M-34 2 Q-38 -60 -41 -100 Q-39 -122 -16 -126 H16 Q39 -122 41 -100 Q38 -60 34 2 Z" fill={l.top} />
        <path d="M-34 -8 H34" stroke={l.topShade} strokeWidth={8} />
        {arm(-1, 0)}
        {arm(1, 1)}
        {l.bag && (
          <>
            <path d="M26 -122 L-30 -30" stroke="#16324F" strokeWidth={4.5} strokeLinecap="round" />
            <rect x={-54} y={-42} width={28} height={24} rx={5} fill="#16324F" />
            <rect x={-48} y={-36} width={16} height={3.5} rx={1.75} fill="#38BDF8" />
          </>
        )}
        <rect x={-8} y={-142} width={16} height={18} fill={l.skinShade} />
        <path d="M-25 -126 Q-29 -100 -11 -92 Q0 -88 11 -92 Q29 -100 25 -126 Q0 -134 -25 -126 Z" fill={l.topShade} />
        <path d="M-16 -120 Q0 -100 16 -120" fill="none" stroke={l.top} strokeWidth={2} />
        <circle cx={-31} cy={-164} r={6} fill={l.skinShade} />
        <circle cx={31} cy={-164} r={6} fill={l.skinShade} />
        <ellipse cx={0} cy={-170} rx={31} ry={l.style === 'short' ? 31 : 33} fill={l.hair} />
        <path d="M-18 -194 Q-4 -202 12 -196" fill="none" stroke="#FFFFFF" strokeOpacity={0.12} strokeWidth={3} strokeLinecap="round" />
        {l.style === 'ponytail' && (
          <>
            <motion.path d={PONY_BACK[0]} fill={l.hair} animate={still ? undefined : { d: walk ? PONY_BACK : [PONY_BACK[0], PONY_BACK[1]] }} transition={walk ? stride : { duration: 2.4, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' }} />
            <circle cx={0} cy={-197} r={6} fill="#38BDF8" />
          </>
        )}
        {l.style === 'bun' && <circle cx={0} cy={-200} r={13} fill={l.hair} />}
        {l.style === 'long' && <path d="M-31 -170 C-34 -130 -30 -112 -22 -104 L22 -104 C30 -112 34 -130 31 -170 Z" fill={l.hair} />}
      </motion.g>
    </g>
  );
};
