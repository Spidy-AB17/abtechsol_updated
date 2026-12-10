// Shared design kit for the light, sky-blue site style (see DESIGN.md).
// Fill #027DBC keeps white button text above 4.5:1; #0596D9 is for large accents and icons, #0EA5E9 for decoration only.
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ChevronLeft, ChevronRight, LucideIcon } from 'lucide-react';

export const spring = { type: 'spring' as const, bounce: 0, duration: 0.5 };

/** Heading / strong text colour (navy ink in light, white in dark). */
export const ink = 'text-[#0B1A33]';
/** Body copy colour. */
export const body = 'text-slate-600';

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#027DBC] hover:bg-[#0369A1] text-white font-semibold shadow-[0_14px_30px_-12px_rgba(2,125,188,0.75)] hover:-translate-y-px hover:shadow-[0_18px_34px_-12px_rgba(2,125,188,0.85)] active:scale-[0.97] transition cursor-pointer';
export const btnOutline =
  'inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-[#027DBC]/40 text-[#027DBC] font-semibold bg-white hover:bg-[#0596D9]/5 hover:border-[#027DBC] hover:-translate-y-px active:scale-[0.97] transition cursor-pointer';

/** White card with a soft navy shadow; add `hoverLift` for interactive cards. */
export const card = 'rounded-[24px] bg-white border border-slate-200/80 shadow-[0_10px_30px_-18px_rgba(11,26,51,0.2)]';
export const hoverLift = 'transition-[translate,box-shadow] duration-500 hover:-translate-y-3 hover:shadow-[0_30px_60px_-28px_rgba(11,26,51,0.35)]';

/** Alternate section band (very light blue-grey) with hairline borders. */
export const sectionAlt = 'bg-[#F4FAFE] border-y border-slate-100';
/** Soft blue gradient panel, e.g. stats strip or banners. */
export const tintPanel =
  'rounded-[28px] bg-gradient-to-br from-[#EAF6FD] via-[#F5FBFF] to-[#EAF7FB] border border-[#0596D9]/10';

/** Faint dot grid; place inside a `relative overflow-hidden` parent. */
export const DotGrid: React.FC<{ className?: string }> = ({ className = '[mask-image:radial-gradient(ellipse_at_top_right,black_15%,transparent_65%)]' }) => (
  <div
    aria-hidden
    className={`pointer-events-none absolute inset-0 opacity-70 ${className}`}
    style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(11,26,51,0.13) 1px, transparent 0)', backgroundSize: '22px 22px' }}
  />
);

/** Fades and lifts children in once when scrolled into view (respects reduced motion via the root MotionConfig). */
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ ...spring, delay }}
  >
    {children}
  </motion.div>
);

/**
 * Scroll-linked section entrance (as on Dhee's home page): the section rises from 72px below,
 * a touch smaller and faded, while its rounded top edge unclips. Settles to no clip at all.
 */
export const SheetRise: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 0.55'] });
  const clipPath = useTransform(scrollYProgress, (p) =>
    p >= 1 ? 'none' : `inset(${9 * (1 - p)}% 0px 0px round ${30 * (1 - p)}px ${30 * (1 - p)}px 0px 0px)`,
  );
  const opacity = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [72, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.985, 1]);
  if (reduce) return <div ref={ref}>{children}</div>;
  return (
    <motion.div ref={ref} style={{ clipPath, opacity, y, scale }}>
      {children}
    </motion.div>
  );
};

/** `LEARN • BUILD • SHIP` widely tracked uppercase line with blue dots. */
export const Eyebrow: React.FC<{ words: string[]; className?: string; center?: boolean }> = ({ words, className = '', center }) => (
  <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.32em] ${ink} ${center ? 'justify-center' : ''} ${className}`}>
    {words.map((w, i) => (
      <React.Fragment key={w}>
        {i > 0 && <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0596D9]" />}
        <span>{w}</span>
      </React.Fragment>
    ))}
  </p>
);

/** `{ OUR PROGRAMS }` section title with an optional small uppercase strapline. */
export const BraceTitle: React.FC<{ lead?: string; accent: string; tail?: string; sub?: React.ReactNode; className?: string }> = ({
  lead,
  accent,
  tail,
  sub,
  className = 'mb-12 lg:mb-14',
}) => (
  <Reveal className={`text-center ${className}`}>
    <h2 className={`font-display font-bold uppercase text-[1.7rem] sm:text-4xl lg:text-[2.75rem] tracking-[-0.01em] leading-tight ${ink}`}>
      <motion.span
        className="inline-block text-[#0596D9] font-light mr-2 sm:mr-4"
        initial={{ opacity: 0, x: -18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ ...spring, delay: 0.15 }}
      >
        {'{'}
      </motion.span>
      {lead && <span>{lead} </span>}
      <span className="text-[#0596D9]">{accent}</span>
      {tail && <span> {tail}</span>}
      <motion.span
        className="inline-block text-[#0596D9] font-light ml-2 sm:ml-4"
        initial={{ opacity: 0, x: 18 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ ...spring, delay: 0.15 }}
      >
        {'}'}
      </motion.span>
    </h2>
    {sub && <p className="mt-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{sub}</p>}
  </Reveal>
);

/** Separator and highlight for BraceTitle straplines. */
export const Sep = () => <span className="mx-2 sm:mx-3 text-slate-300">|</span>;
export const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => <span className="text-[#027DBC]">{children}</span>;

/** Big editorial headline: light weight, very tight tracking, one bold blue phrase passed as `accent`. */
export const DisplayTitle: React.FC<{ as?: 'h1' | 'h2'; children: React.ReactNode; accent?: React.ReactNode; className?: string }> = ({
  as: Tag = 'h2',
  children,
  accent,
  className = '',
}) => (
  <Tag className={`font-display font-light leading-[1] tracking-[-0.055em] ${ink} ${className}`}>
    {children}
    {accent && (
      <>
        {' '}
        <span className="font-semibold text-[#0596D9]">{accent}</span>
      </>
    )}
  </Tag>
);

/** Outlined icon circle with a two-line label: dark first line, accent second line. */
export const IconLabel: React.FC<{ icon: LucideIcon; top: string; bottom: string }> = ({ icon: I, top, bottom }) => (
  <div className="flex items-center gap-3">
    <IconCircle icon={I} />
    <span className="text-[13px] leading-tight">
      <span className="block text-slate-700">{top}</span>
      <span className="block font-semibold text-[#027DBC]">{bottom}</span>
    </span>
  </div>
);

/** Outlined blue icon circle. */
export const IconCircle: React.FC<{ icon: LucideIcon; size?: 'sm' | 'md' | 'lg' }> = ({ icon: I, size = 'sm' }) => {
  const s = { sm: 'w-11 h-11 [&>svg]:w-5 [&>svg]:h-5', md: 'w-14 h-14 [&>svg]:w-6 [&>svg]:h-6', lg: 'w-16 h-16 [&>svg]:w-7 [&>svg]:h-7' }[size];
  return (
    <span className={`${s} shrink-0 rounded-full border border-[#0596D9]/35 text-[#0596D9] flex items-center justify-center bg-[#F0F9FF]`}>
      <I />
    </span>
  );
};

/** Short accent bar under card titles. */
export const AccentDash: React.FC<{ color?: string; className?: string }> = ({ color = '#0596D9', className = 'mt-4' }) => (
  <span aria-hidden className={`block w-8 h-[3px] rounded-full ${className}`} style={{ backgroundColor: color }} />
);

/** `PRO|GRAMS` section title: first part in sky, hairlines on both sides. */
export const LinedTitle: React.FC<{ accent: string; rest?: string; sub?: React.ReactNode; className?: string }> = ({
  accent,
  rest,
  sub,
  className = 'mb-10 lg:mb-14',
}) => (
  <Reveal className={`text-center ${className}`}>
    <div className="flex items-center justify-center gap-4 sm:gap-8">
      <motion.span
        aria-hidden
        className="h-px w-10 sm:w-24 bg-[#0EA5E9] origin-right"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ ...spring, duration: 0.8, delay: 0.2 }}
      />
      <h2 className={`font-display font-extrabold uppercase text-[2.1rem] sm:text-5xl tracking-[-0.01em] leading-none ${ink}`}>
        <span className="text-[#0596D9]">{accent}</span>
        {rest}
      </h2>
      <motion.span
        aria-hidden
        className="h-px w-10 sm:w-24 bg-[#0EA5E9] origin-left"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ ...spring, duration: 0.8, delay: 0.2 }}
      />
    </div>
    {sub && <p className="mt-5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{sub}</p>}
  </Reveal>
);

/** Two-line uppercase label over a solid sky number box (stats bands). */
export const StatBox: React.FC<{ top: string; bottom: string; value: string }> = ({ top, bottom, value }) => (
  <div className="flex flex-col items-center text-center px-3 sm:px-5">
    <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] leading-snug text-[#1B2536]">
      {top}
      <br />
      {bottom}
    </span>
    <span className="mt-2.5 inline-flex min-w-[68px] justify-center rounded-lg bg-[#027DBC] px-4 py-1.5 font-display text-2xl font-semibold text-white shadow-[0_10px_24px_-12px_rgba(2,125,188,0.9)]">
      <CountUp value={value} />
    </span>
  </div>
);

/** Counts the leading number of `value` up from 0 the first time it scrolls into view ("100%" → 0%…100%). */
export const CountUp: React.FC<{ value: string; duration?: number }> = ({ value, duration = 1.4 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduce = useReducedMotion();
  const match = value.match(/^(\d+)(.*)$/);
  const isNumber = !!match;
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : '';
  const [shown, setShown] = useState(isNumber && !reduce ? 0 : target);
  useEffect(() => {
    if (!isNumber || reduce) {
      setShown(target);
      return;
    }
    if (!inView) return;
    const controls = animate(0, target, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, reduce, target, duration, isNumber]);
  return <span ref={ref}>{isNumber ? `${shown}${suffix}` : value}</span>;
};

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

/**
 * Horizontal scroll-snap row with round arrow buttons, like a card carousel.
 * Arrows and the progress bar only appear when the row actually overflows (e.g. 4 cards fit on desktop, 1 on phones).
 */
export const Carousel: React.FC<{ label: string; children: React.ReactNode; itemClassName?: string }> = ({
  label,
  children,
  itemClassName = 'w-full sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState({ prev: false, next: false, thumb: 1, left: 0 });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setState({
      prev: el.scrollLeft > 4,
      next: el.scrollLeft < max - 4,
      thumb: el.clientWidth / el.scrollWidth,
      left: el.scrollLeft / el.scrollWidth,
    });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    el.scrollBy({ left: dir * (first.offsetWidth + 20), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const scrollable = state.prev || state.next;
  const arrow =
    'absolute top-1/2 -translate-y-1/2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#0596D9] bg-white text-[#027DBC] flex items-center justify-center shadow-[0_8px_20px_-12px_rgba(11,26,51,0.4)] hover:bg-[#F0F9FF] active:scale-95 transition disabled:opacity-30 disabled:pointer-events-none cursor-pointer';

  return (
    <div className={`relative ${scrollable ? 'px-12 sm:px-16' : ''}`}>
      {scrollable && (
        <>
          <button type="button" aria-label={`Previous in ${label}`} onClick={() => step(-1)} disabled={!state.prev} className={`${arrow} left-0`}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button type="button" aria-label={`Next in ${label}`} onClick={() => step(1)} disabled={!state.next} className={`${arrow} right-0`}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}
      <div
        ref={ref}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={measure}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pt-4 -mt-2 pb-6 -mb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0596D9] rounded-[24px]"
      >
        {React.Children.map(children, (child) => (
          <div className={`snap-start shrink-0 ${itemClassName}`}>{child}</div>
        ))}
      </div>
      {scrollable && (
        <div aria-hidden className="relative mx-auto mt-4 h-1 w-24 rounded-full bg-slate-200 overflow-hidden">
          <span
            className="absolute inset-y-0 rounded-full bg-[#0EA5E9] transition-[left] duration-200"
            style={{ width: `${state.thumb * 100}%`, left: `${state.left * 100}%` }}
          />
        </div>
      )}
    </div>
  );
};

/** Line-art city skyline (decorative). Colour comes from `currentColor`; buildings are filled with the page background. */
export const Skyline: React.FC<{ className?: string; fillClassName?: string }> = ({
  className = '',
  fillClassName = 'fill-white',
}) => {
  const id = useId().replace(/:/g, '');
  // Trigger once on the whole drawing: zero-height buildings on a clipped edge never count as "in view" themselves.
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, amount: 0.15 });
  const layers = useMemo(() => {
    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const make = (minH: number, maxH: number) => {
      const out: { x: number; w: number; h: number; spire: boolean }[] = [];
      for (let x = -12; x < 1212; ) {
        const w = 26 + rnd() * 50;
        out.push({ x, w, h: minH + rnd() * (maxH - minH), spire: rnd() > 0.78 });
        x += w + 3 + rnd() * 9;
      }
      return out;
    };
    return [make(90, 220), make(40, 150)];
  }, []);
  return (
    <svg ref={svgRef} viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden fill="none">
      <defs>
        <pattern id={`w${id}`} width="9" height="13" patternUnits="userSpaceOnUse">
          <rect x="3" y="4" width="3.5" height="5.5" fill="currentColor" opacity="0.45" />
        </pattern>
      </defs>
      {layers.map((layer, i) => (
        <g key={i} opacity={i === 0 ? 0.5 : 1}>
          {layer.map((b, j) => (
            <motion.g
              key={j}
              style={{ originY: 1, transformBox: 'fill-box' }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: inView ? 1 : 0 }}
              transition={{ ...spring, duration: 0.9, delay: (b.x / 1200) * 0.5 + i * 0.12 }}
            >
              {b.spire && <path d={`M${b.x + b.w / 2} ${260 - b.h - 28}V${260 - b.h}`} stroke="currentColor" strokeWidth="1.2" />}
              <rect x={b.x} y={260 - b.h} width={b.w} height={b.h} className={fillClassName} />
              <rect x={b.x} y={260 - b.h} width={b.w} height={b.h} fill={`url(#w${id})`} stroke="currentColor" strokeWidth="1" />
            </motion.g>
          ))}
        </g>
      ))}
    </svg>
  );
};
