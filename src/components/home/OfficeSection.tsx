import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Clock, Globe2, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { AccentDash, BraceTitle, Hi, Reveal, Sep, card, ink, sectionAlt } from '../common/ui';

// Real contact details, as in Footer.tsx / ContactView.tsx.
const PHONE = '+91 88613 75377';
const TEL = 'tel:+918861375377';
const EMAIL = 'abtechsol660@gmail.com';
const HOURS = 'Mon–Sat, 9:00 AM – 7:00 PM IST';
const WHATSAPP_URL = "https://wa.me/918861375377?text=Hello%20AB%20TechSol,%20I'd%20like%20to%20discuss%20a%20project.";
const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Hassan%2C%20Karnataka';

const S = '#0596D9'; // line colour for every drawing

// ---------------------------------------------------------------- illustrations
const SkyBackdrop: React.FC<{ id: string }> = ({ id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E0F2FE" />
        <stop offset="1" stopColor="#F5FBFF" />
      </linearGradient>
    </defs>
    <rect width="400" height="240" fill={`url(#${id})`} />
    <g fill="#fff">
      <ellipse cx="74" cy="52" rx="28" ry="9" />
      <circle cx="64" cy="45" r="11" />
      <circle cx="82" cy="42" r="14" />
      <ellipse cx="262" cy="34" rx="20" ry="6" />
      <circle cx="268" cy="29" r="9" />
    </g>
  </>
);

const upperWindows = [108, 147, 186, 225, 264];
const lowerWindows = [108, 141, 229, 262];

/** Original line drawing of a two-storey office front; windows light up once in view. */
const OfficeArt: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const lit = (i: number) => ({
    initial: { fill: '#F0F9FF' },
    animate: { fill: inView ? '#BAE6FD' : '#F0F9FF' },
    transition: { duration: 0.4, delay: 0.3 + i * 0.12 },
  });
  return (
    <svg ref={ref} viewBox="0 0 400 240" className="absolute inset-0 w-full h-full" aria-hidden fill="none">
      <SkyBackdrop id="office-sky" />
      <circle cx="326" cy="58" r="24" fill="#fff" stroke="#BAE6FD" />
      {/* distant blocks */}
      <g fill="#F0F9FF" stroke="#BAE6FD">
        <rect x="8" y="128" width="40" height="72" />
        <rect x="50" y="150" width="28" height="50" />
        <rect x="328" y="118" width="34" height="82" />
        <rect x="364" y="146" width="30" height="54" />
      </g>
      {/* ground */}
      <rect y="200" width="400" height="40" fill="#F0F9FF" />
      <path d="M0 200H400" stroke="#BAE6FD" strokeWidth="1.5" />
      <path d="M0 216H400" stroke="#E0F2FE" />
      {/* trees */}
      {[64, 344].map((x) => (
        <g key={x}>
          <path d={`M${x} 200V172`} stroke={S} strokeWidth="2" strokeLinecap="round" />
          <circle cx={x} cy="160" r="16" fill="#BAE6FD" stroke={S} strokeWidth="1.5" />
        </g>
      ))}
      {/* building */}
      <rect x="95" y="82" width="210" height="118" fill="#fff" stroke={S} strokeWidth="1.5" />
      <rect x="88" y="74" width="224" height="10" rx="2" fill="#0B1A33" />
      <path d="M95 137H305" stroke="#BAE6FD" />
      {/* sign */}
      <motion.g
        style={{ originX: '200px', originY: '76px' }}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
        transition={{ type: 'spring', bounce: 0.35, duration: 0.6, delay: 0.2 }}
      >
        <rect x="148" y="50" width="104" height="24" rx="7" fill="#fff" stroke={S} strokeWidth="1.5" />
        <text x="200" y="66.5" textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#0B1A33" style={{ fontFamily: 'inherit' }}>
          AB TechSol
        </text>
      </motion.g>
      {/* upper floor: windows with monitors */}
      {upperWindows.map((x, i) => (
        <g key={x}>
          <motion.rect x={x} y="94" width="30" height="32" rx="2" stroke={S} {...lit(i)} />
          {i % 2 === 0 && (
            <>
              <rect x={x + 9} y="111" width="12" height="8" rx="1" fill={S} />
              <path d={`M${x + 15} 119V123`} stroke={S} />
            </>
          )}
        </g>
      ))}
      {/* ground floor */}
      {lowerWindows.map((x, i) => (
        <motion.rect key={x} x={x} y="148" width="30" height="38" rx="2" stroke={S} {...lit(i + 5)} />
      ))}
      <path d="M176 146H224L220 154H180Z" fill={S} />
      <rect x="182" y="156" width="36" height="44" fill="#F0F9FF" stroke={S} strokeWidth="1.5" />
      <path d="M200 156V200M196 172V180M204 172V180" stroke={S} strokeLinecap="round" />
      <rect x="160" y="190" width="16" height="10" rx="2" fill="#BAE6FD" stroke={S} />
      <rect x="224" y="190" width="16" height="10" rx="2" fill="#BAE6FD" stroke={S} />
    </svg>
  );
};

const hub = { x: 228, y: 112 };
const nodes = [
  { x: 120, y: 78 },
  { x: 112, y: 158 },
  { x: 296, y: 72 },
  { x: 302, y: 170 },
  { x: 170, y: 194 },
];

/** Original globe with connection arcs from the Hassan hub that draw in once in view. Nodes are decorative, not real cities. */
const GlobeArt: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <svg ref={ref} viewBox="0 0 400 240" className="absolute inset-0 w-full h-full" aria-hidden fill="none">
      <SkyBackdrop id="globe-sky" />
      <defs>
        <clipPath id="globe-clip">
          <circle cx="200" cy="120" r="88" />
        </clipPath>
      </defs>
      <ellipse cx="200" cy="124" rx="160" ry="34" stroke="#BAE6FD" strokeDasharray="4 6" transform="rotate(-10 200 124)" />
      <circle cx="200" cy="120" r="88" fill="#fff" stroke={S} strokeWidth="1.5" />
      <g clipPath="url(#globe-clip)" stroke="#E0F2FE" strokeWidth="1.2">
        <ellipse cx="200" cy="120" rx="88" ry="30" />
        <path d="M112 86H288M112 154H288M112 120H288" />
        <ellipse cx="200" cy="120" rx="30" ry="88" />
        <ellipse cx="200" cy="120" rx="62" ry="88" />
        {/* abstract land shapes */}
        <path d="M140 70c18-10 40-6 46 8s-8 26-24 30-34-6-36-18 4-16 14-20Z" fill="#E0F2FE" stroke="#BAE6FD" />
        <path d="M214 92c14-8 36-4 42 10s-2 34-16 40-30-4-34-18 0-26 8-32Z" fill="#E0F2FE" stroke="#BAE6FD" />
        <path d="M150 150c12-4 26 2 28 12s-6 22-18 22-20-8-20-18 2-14 10-16Z" fill="#E0F2FE" stroke="#BAE6FD" />
      </g>
      {nodes.map((n, i) => {
        const mx = (hub.x + n.x) / 2;
        const my = (hub.y + n.y) / 2 - 35;
        return (
          <g key={i}>
            <motion.path
              d={`M${hub.x} ${hub.y}Q${mx} ${my} ${n.x} ${n.y}`}
              stroke={S}
              strokeWidth="1.6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 0.8, 0.3, 1], delay: 0.2 + i * 0.15 }}
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r="4.5"
              fill="#fff"
              stroke={S}
              strokeWidth="2"
              style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
              initial={{ scale: 0 }}
              animate={{ scale: inView ? 1 : 0 }}
              transition={{ type: 'spring', bounce: 0.4, duration: 0.45, delay: 0.9 + i * 0.15 }}
            />
          </g>
        );
      })}
      <circle cx={hub.x} cy={hub.y} r="14" fill={S} opacity="0.15" />
      <circle cx={hub.x} cy={hub.y} r="6" fill="#027DBC" stroke="#fff" strokeWidth="2" />
      <rect x={hub.x + 12} y={hub.y + 6} width="52" height="18" rx="9" fill="#fff" stroke={S} />
      <text x={hub.x + 38} y={hub.y + 18.5} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0B1A33" style={{ fontFamily: 'inherit' }}>
        Hassan
      </text>
    </svg>
  );
};

// Small vignettes in place of photo thumbnails (64 x 44 each).
const vignettes: Record<string, React.ReactNode> = {
  Desk: (
    <>
      <path d="M10 30H54M14 30V40M50 30V40M33 24V30" />
      <rect x="24" y="12" width="18" height="12" rx="1.5" fill="#fff" />
      <rect x="46" y="24" width="6" height="6" rx="1" fill="#BAE6FD" />
      <circle cx="49" cy="20" r="4" fill="#BAE6FD" />
    </>
  ),
  Meetings: (
    <>
      <rect x="21" y="5" width="22" height="12" rx="1.5" fill="#fff" />
      <path d="M25 11H37M9 34a5 5 0 0 1 10 0M45 34a5 5 0 0 1 10 0" />
      <circle cx="14" cy="26" r="3.5" fill="#BAE6FD" />
      <circle cx="50" cy="26" r="3.5" fill="#BAE6FD" />
      <ellipse cx="32" cy="35" rx="14" ry="4.5" fill="#fff" />
    </>
  ),
  'Code review': (
    <>
      <rect x="9" y="6" width="44" height="30" rx="3" fill="#fff" />
      <path d="M9 12H53" />
      <path d="M15 18H30M19 23H40M19 28H33" stroke="#7DD3FC" />
      <circle cx="49" cy="33" r="7" fill="#027DBC" stroke="none" />
      <path d="M45.5 33l2.5 2.5 4.5-5" stroke="#fff" />
    </>
  ),
  Launch: (
    <>
      <path d="M27 26l-6 7 6-1ZM37 26l6 7-6-1Z" fill="#BAE6FD" />
      <path d="M32 5c8 6 8 20 5 27H27c-3-7-3-21 5-27Z" fill="#fff" />
      <circle cx="32" cy="17" r="3" fill="#BAE6FD" />
      <path d="M29 32q3 10 6 0" fill="#7DD3FC" />
    </>
  ),
  'Video calls': (
    <>
      <rect x="12" y="5" width="40" height="27" rx="2" fill="#fff" />
      <path d="M8 34H56L53 38H11Z" fill="#E0F2FE" />
      {[
        [15, 8],
        [33, 8],
        [15, 19.5],
        [33, 19.5],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width="16" height="9.5" rx="1" fill="#E0F2FE" stroke="none" />
          <circle cx={x + 8} cy={y + 4.75} r="2.2" fill="#7DD3FC" stroke="none" />
        </g>
      ))}
    </>
  ),
  Chat: (
    <>
      <path d="M14 8h24a6 6 0 0 1 6 6v4a6 6 0 0 1-6 6H20l-6 5v-5a6 6 0 0 1-6-6v-4a6 6 0 0 1 6-6Z" fill="#fff" />
      <path d="M15 14H34M15 19H28" stroke="#7DD3FC" />
      <path d="M30 22h20a6 6 0 0 1 6 6v2a6 6 0 0 1-6 6v4l-5-4H30a6 6 0 0 1-6-6v-2a6 6 0 0 1 6-6Z" fill="#BAE6FD" />
      <circle cx="34" cy="29" r="1.4" fill={S} stroke="none" />
      <circle cx="40" cy="29" r="1.4" fill={S} stroke="none" />
      <circle cx="46" cy="29" r="1.4" fill={S} stroke="none" />
    </>
  ),
};

// ---------------------------------------------------------------- card
const pill =
  'inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-[#027DBC]/40 bg-white text-[14px] font-semibold text-[#027DBC] hover:bg-[#F0F9FF] hover:border-[#027DBC] active:scale-[0.97] transition';

const OfficeCard: React.FC<{
  art: React.ReactNode;
  icon: typeof MapPin;
  kicker: string;
  name: string;
  about: string;
  scenes: string[];
  actions: React.ReactNode;
}> = ({ art, icon: Icon, kicker, name, about, scenes, actions }) => (
  <article className={`h-full flex flex-col overflow-hidden ${card}`}>
    <div className="relative aspect-[5/3] border-b border-[#E0F2FE]">{art}</div>
    <div className="p-6 sm:p-7 flex flex-col flex-1">
      <div className="flex items-center gap-3.5">
        <span className="w-11 h-11 shrink-0 rounded-xl border border-[#0596D9]/35 bg-[#F0F9FF] text-[#0596D9] grid place-items-center">
          <Icon className="w-5 h-5" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{kicker}</p>
          <h3 className={`font-display font-semibold text-[20px] leading-snug tracking-[-0.01em] ${ink}`}>{name}</h3>
        </div>
      </div>
      <AccentDash className="mt-5" />
      <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{about}</p>

      <ul className="mt-5 grid grid-cols-4 gap-2 sm:gap-3">
        {scenes.map((s) => (
          <li key={s} className="text-center">
            <svg
              viewBox="0 0 64 44"
              aria-hidden
              fill="none"
              stroke={S}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-full h-auto rounded-xl bg-[#F0F9FF] border border-[#E0F2FE]"
            >
              {vignettes[s]}
            </svg>
            <span className="mt-1.5 block text-[11px] font-medium leading-tight text-slate-600">{s}</span>
          </li>
        ))}
      </ul>

      <ul className="mt-6 pt-5 border-t border-slate-100 space-y-2.5 text-[14px] text-slate-600">
        <li className="flex items-start gap-2.5">
          <Phone className="w-4 h-4 mt-0.5 text-[#0596D9] shrink-0" />
          <span>
            <span className={`font-semibold ${ink}`}>Phone & WhatsApp:</span>{' '}
            <a href={TEL} className="hover:text-[#027DBC] hover:underline underline-offset-4">{PHONE}</a>
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <Mail className="w-4 h-4 mt-0.5 text-[#0596D9] shrink-0" />
          <span className="min-w-0">
            <span className={`font-semibold ${ink}`}>Email:</span>{' '}
            <a href={`mailto:${EMAIL}`} className="break-all hover:text-[#027DBC] hover:underline underline-offset-4">{EMAIL}</a>
          </span>
        </li>
        <li className="flex items-start gap-2.5">
          <Clock className="w-4 h-4 mt-0.5 text-[#0596D9] shrink-0" />
          <span>
            <span className={`font-semibold ${ink}`}>Hours:</span> {HOURS}
          </span>
        </li>
      </ul>

      <div className="mt-auto pt-6 flex flex-wrap gap-3">{actions}</div>
    </div>
  </article>
);

const whatsappLink = (
  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={pill}>
    <MessageCircle className="w-4 h-4" /> Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
  </a>
);

/** Home-page "where we work" section: the Hassan home base and remote delivery, real contact details only. */
export const OfficeSection: React.FC = () => (
  <section className={`py-24 lg:py-28 ${sectionAlt}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BraceTitle
        lead="Where We"
        accent="Work"
        sub={
          <>
            1 home base
            <Sep />
            Remote-first — <Hi>India & global</Hi>
            <Sep />
            Mon–Sat, 9 AM–7 PM IST
          </>
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
        <Reveal className="h-full">
          <OfficeCard
            art={<OfficeArt />}
            icon={MapPin}
            kicker="Home base"
            name="Hassan, Karnataka"
            about="Hassan, Karnataka, India. Our home base, and the studio for offline internship sessions."
            scenes={['Desk', 'Meetings', 'Code review', 'Launch']}
            actions={
              <>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={pill}>
                  <Navigation className="w-4 h-4" /> Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                </a>
                {whatsappLink}
              </>
            }
          />
        </Reveal>
        <Reveal className="h-full" delay={0.06}>
          <OfficeCard
            art={<GlobeArt />}
            icon={Globe2}
            kicker="Remote delivery"
            name="India & worldwide"
            about="Remote-first across India & global. Reach the team by phone, email or WhatsApp."
            scenes={['Video calls', 'Chat', 'Code review', 'Launch']}
            actions={
              <>
                {whatsappLink}
                <a href={`mailto:${EMAIL}`} className={pill}>
                  <Mail className="w-4 h-4" /> Email us
                </a>
              </>
            }
          />
        </Reveal>
      </div>
    </div>
  </section>
);
