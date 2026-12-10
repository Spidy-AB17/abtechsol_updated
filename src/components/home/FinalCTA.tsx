import React, { useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, Calculator, MessageSquare } from 'lucide-react';
import { btnOutline, btnPrimary, Reveal } from '../common/ui';
import { f, gridLights, litEdges, rand, towerRow, windowLights } from './cityArt';

interface FinalCTAProps {
  onStartProject: () => void;
  onOpenEstimator: () => void;
}

const Sky: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-[#0596D9] [text-shadow:0_0_8px_rgba(14,165,233,0.3),0_0_16px_rgba(14,165,233,0.12)]">{children}</span>
);

const lines = [
  <>Let <Sky>Ideas</Sky> Lead The Way</>,
  <>And <Sky>Code</Sky> Carry You To <Sky>Launch</Sky></>,
];

const ease = [0.22, 0.8, 0.3, 1] as const;
// Lines slide up out of their masks. Triggered by the whole heading: a line hidden below its own mask never counts as in view.
const lineReveal = { hidden: { y: '110%' }, shown: { y: 0 } };

/* ------------------------------------------------------------------ */
/* Scene: the same sky-blue city as the StatsBand panorama, built around one tall tower with the sun behind it. */
/* Scene units: x 0..1600, street level 600. The sun sits behind the tower at (800, 370).                       */
/* ------------------------------------------------------------------ */

const SUN = { x: 800, y: 370 };
const far = towerRow({ seed: 3, base: 530, w: [16, 44], h: [40, 175] });
const mid = towerRow({ seed: 12, base: 568, w: [28, 64], h: [80, 260], skip: [[690, 910]] });
const midEdges = litEdges(mid.boxes, SUN.x, 568);
const midLights = windowLights(mid.boxes, 568, 8, 0.12, 1e9);
const near = towerRow({ seed: 44, base: 600, w: [56, 118], h: [110, 320], skip: [[650, 950]], sink: 60 });
const nearEdges = litEdges(near.boxes, SUN.x, 660, 3);
const nearLights = gridLights(near.boxes, 600, 6, 0.05);
const street = towerRow({ seed: 52, base: 600, w: [24, 70], h: [26, 84], sink: 20 });
const streetLights = windowLights(street.boxes, 600, 21, 0.1, 1e9);

// The central tower: three tapering setbacks, a pointed crown and a mast.
const TOWER = 'M722 640L730 380H740L746 250H756L762 170H770L776 130L800 104L824 130L830 170H838L844 250H854L860 380H870L878 640Z';

const rays = Array.from({ length: 14 }, (_, i) => {
  const a = ((i * (360 / 14) + 8) * Math.PI) / 180;
  const hw = [0.03, 0.016, 0.045, 0.022, 0.012, 0.036, 0.02][i % 7];
  return `M0 0L${f(Math.cos(a - hw) * 760)} ${f(Math.sin(a - hw) * 760)}L${f(Math.cos(a + hw) * 760)} ${f(Math.sin(a + hw) * 760)}Z`;
}).join('');

/** Small light motes drifting up over the city. Runs only while on screen; never mounted under reduced motion. */
const Particles: React.FC<{ className?: string }> = ({ className }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const inView = useInView(ref, { margin: '80px' });
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !inView) return;
    let w = 0;
    let h = 0;
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    const r = rand(17);
    const motes = Array.from({ length: 44 }, () => ({
      x: r(),
      y: r(),
      size: 0.7 + r() * 1.5,
      speed: 10 + r() * 22, // px per second
      alpha: 0.45 + r() * 0.5,
      phase: r() * Math.PI * 2,
      color: r() > 0.45 ? '255,255,255' : '186,230,253',
    }));
    let raf = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= (m.speed * dt) / h;
        if (m.y < -0.02) {
          m.y = 1.02;
          m.x = r();
        }
        const x = m.x * w + Math.sin(t / 1800 + m.phase) * 8;
        const y = m.y * h;
        // Fade in from the street and out as they climb into the sky.
        const a = m.alpha * Math.min(1, (1 - m.y) * 6, m.y * 1.6) * (0.75 + 0.25 * Math.sin(t / 600 + m.phase));
        ctx.fillStyle = `rgba(${m.color},${(a * 0.25).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, m.size * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(${m.color},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, m.size, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [inView]);
  return <canvas ref={ref} aria-hidden className={className} />;
};

/** Closing banner over an illustrated sunrise city; sits directly above the dark footer, which its street level meets. */
export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartProject, onOpenEstimator }) => {
  const sceneRef = useRef<HTMLDivElement>(null);
  const shown = useInView(sceneRef, { once: true, margin: '-60px' });
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-white pt-24 lg:pt-28">
      <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true }}
          className="font-display font-extrabold text-[2.1rem] sm:text-5xl lg:text-[3.6rem] leading-[1.08] tracking-[-0.035em] text-[#0B1A33]"
        >
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
              <motion.span className="block" variants={lineReveal} transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.15 }}>
                {line}
              </motion.span>
            </span>
          ))}
        </motion.h2>
        <p className="mt-6 max-w-2xl mx-auto text-[17px] leading-relaxed text-slate-600">
          Tell us what you want to build or learn. We reply within one business day with clear next steps, and no obligation.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button onClick={onStartProject} className={btnPrimary}>
            Start a Project <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="https://wa.me/918861375377?text=Hello%20AB%20TechSol,%20I'd%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className={btnOutline}
          >
            <MessageSquare className="w-4 h-4" /> Talk on WhatsApp
          </a>
        </div>
        <button
          onClick={onOpenEstimator}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC] hover:underline underline-offset-4 cursor-pointer"
        >
          <Calculator className="w-4 h-4" /> Use the project estimator
        </button>
      </Reveal>

      {/* The scene's top fades into the white section, so the copy above always sits on plain white. */}
      <div
        ref={sceneRef}
        aria-hidden
        className="relative mt-6 h-[clamp(300px,34vw,600px)] [mask-image:linear-gradient(to_bottom,transparent,#000_36%)]"
      >
        <svg viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 w-full h-full" focusable="false">
          <defs>
            <linearGradient id="fc-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F5FBFF" />
              <stop offset="0.45" stopColor="#CFEBFA" />
              <stop offset="0.8" stopColor="#8ED5F9" />
              <stop offset="1" stopColor="#5BBEF2" />
            </linearGradient>
            <radialGradient id="fc-glow">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.08" stopColor="#FFF7E6" stopOpacity="0.95" />
              <stop offset="0.25" stopColor="#F0F9FF" stopOpacity="0.75" />
              <stop offset="0.5" stopColor="#E0F2FE" stopOpacity="0.32" />
              <stop offset="1" stopColor="#E0F2FE" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="fc-ray" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="760">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.45" />
              <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.08" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="fc-far" gradientUnits="userSpaceOnUse" x1="0" y1="360" x2="0" y2="540">
              <stop offset="0" stopColor="#A9D7F1" />
              <stop offset="1" stopColor="#D3ECF9" />
            </linearGradient>
            <linearGradient id="fc-mid" gradientUnits="userSpaceOnUse" x1="0" y1="300" x2="0" y2="580">
              <stop offset="0" stopColor="#5C9FCD" />
              <stop offset="1" stopColor="#8FC6E8" />
            </linearGradient>
            <linearGradient id="fc-near" gradientUnits="userSpaceOnUse" x1="0" y1="260" x2="0" y2="600">
              <stop offset="0" stopColor="#2E74A4" />
              <stop offset="0.55" stopColor="#1C5583" />
              <stop offset="1" stopColor="#0F3358" />
            </linearGradient>
            <linearGradient id="fc-tower" gradientUnits="userSpaceOnUse" x1="0" y1="104" x2="0" y2="600">
              <stop offset="0" stopColor="#2A6C9C" />
              <stop offset="0.6" stopColor="#174A75" />
              <stop offset="1" stopColor="#0D2E50" />
            </linearGradient>
            <linearGradient id="fc-haze" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFFFFF" stopOpacity="0" />
              <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="fc-low" gradientUnits="userSpaceOnUse" x1="0" y1="516" x2="0" y2="600">
              <stop offset="0" stopColor="#1A4772" />
              <stop offset="1" stopColor="#0B1A33" />
            </linearGradient>
            <linearGradient id="fc-street" gradientUnits="userSpaceOnUse" x1="0" y1="540" x2="0" y2="600">
              <stop offset="0" stopColor="#07111F" stopOpacity="0" />
              <stop offset="0.75" stopColor="#07111F" stopOpacity="0.85" />
              <stop offset="1" stopColor="#07111F" />
            </linearGradient>
            <pattern id="fc-win" width="11" height="15" patternUnits="userSpaceOnUse">
              <rect x="3" y="4" width="5" height="8" fill="#BAE6FD" opacity="0.2" />
            </pattern>
          </defs>

          <rect width="1600" height="600" fill="url(#fc-sky)" />

          {/* The sun rises behind the central tower as the banner comes into view */}
          <motion.g
            initial={{ opacity: 0, scale: 0.45, y: 70 }}
            animate={shown ? { opacity: 1, scale: 1, y: 0 } : undefined}
            transition={{ duration: 1.6, ease }}
          >
            <circle cx={SUN.x} cy={SUN.y} r="560" fill="url(#fc-glow)" />
            <path d={rays} transform={`translate(${SUN.x} ${SUN.y})`} fill="url(#fc-ray)" />
            <circle cx={SUN.x} cy={SUN.y} r="70" fill="#FFFDF6" opacity="0.9" />
          </motion.g>

          <motion.g
            initial={{ opacity: 0.35, y: 28 }}
            animate={shown ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1.2, ease }}
          >
            <path d={far.d} fill="url(#fc-far)" />
            <rect y="430" width="1600" height="110" fill="url(#fc-haze)" />
            <path d={mid.d} fill="url(#fc-mid)" />
            <path d={midEdges} fill="#E0F2FE" opacity="0.6" />
            <path d={midLights.d} fill="#F0F9FF" opacity="0.85" />
            <rect y="440" width="1600" height="80" fill="url(#fc-haze)" opacity="0.7" />

            {/* Central tower, backlit: glowing outline, window grid, lit setbacks and a mast */}
            <path d={TOWER} fill="none" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="16" strokeLinejoin="round" />
            <path d={TOWER} fill="none" stroke="#E0F2FE" strokeWidth="4" />
            <path d={TOWER} fill="url(#fc-tower)" />
            <path d={TOWER} fill="url(#fc-win)" />
            <path d="M776 130L800 104L824 130Z" fill="#E0F2FE" opacity="0.45" />
            <path d="M730 380H870V382.5H730ZM746 250H854V252.5H746ZM762 170H838V172.5H762Z" fill="#E0F2FE" opacity="0.7" />
            <rect x="798.5" y="130" width="3" height="470" fill="#BAE6FD" opacity="0.3" />
            <path d="M798.6 104V40h2.8V104Z" fill="#2A6C9C" />
            <circle cx="800" cy="40" r="3.2" fill="#FFF7E6" />
            <path d="M768 200h5v8h-5zM823 230h5v8h-5zM757 296h5v8h-5zM834 341h5v8h-5zM790 431h5v8h-5zM746 476h5v8h-5zM845 521h5v8h-5z" fill="#FFF7E6" opacity="0.9" />

            <path d={near.d} fill="url(#fc-near)" />
            <path d={near.d} fill="url(#fc-win)" />
            <path d={nearEdges} fill="#BAE6FD" opacity="0.5" />
            <path d={nearLights} fill="#FFF7E6" opacity="0.85" />
            <path d={street.d} fill="url(#fc-low)" />
            <path d={streetLights.d} fill="#FFF7E6" opacity="0.7" />
            <rect y="540" width="1600" height="62" fill="url(#fc-street)" />
          </motion.g>
        </svg>
        {!reduce && <Particles className="absolute inset-0 w-full h-full" />}
      </div>
    </section>
  );
};
