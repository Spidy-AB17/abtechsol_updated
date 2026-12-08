// Shared design kit for the light, editorial site style (see DESIGN.md).
// Fill #0070E0 keeps white button text above 4.5:1; #0A84FF is reserved for large accents and icons.
import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

export const spring = { type: 'spring' as const, bounce: 0, duration: 0.5 };

/** Heading / strong text colour (navy ink in light, white in dark). */
export const ink = 'text-[#0B1A33] dark:text-white';
/** Body copy colour. */
export const body = 'text-slate-600 dark:text-slate-300';

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[#0070E0] hover:bg-[#005FC0] text-white font-semibold shadow-[0_14px_30px_-12px_rgba(0,112,224,0.75)] active:scale-[0.97] transition cursor-pointer';
export const btnOutline =
  'inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-[#0070E0]/40 text-[#0066D6] dark:text-[#5AB0FF] font-semibold bg-white dark:bg-transparent hover:bg-[#0A84FF]/5 hover:border-[#0070E0] active:scale-[0.97] transition cursor-pointer';

/** White card with a soft navy shadow; add `hoverLift` for interactive cards. */
export const card = 'rounded-[24px] bg-white dark:bg-[#0B1B2B] border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_30px_-18px_rgba(11,26,51,0.2)]';
export const hoverLift = 'transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(11,26,51,0.3)]';

/** Alternate section band (very light blue-grey) with hairline borders. */
export const sectionAlt = 'bg-[#F6F9FD] dark:bg-[#081524] border-y border-slate-100 dark:border-slate-800/80';
/** Soft blue gradient panel, e.g. stats strip or banners. */
export const tintPanel =
  'rounded-[28px] bg-gradient-to-br from-[#EEF5FF] via-[#F6FAFF] to-[#EAF7FB] dark:from-[#0B1B2B] dark:via-[#0B1B2B] dark:to-[#07121F] border border-[#0A84FF]/10 dark:border-slate-800';

/** Faint dot grid; place inside a `relative overflow-hidden` parent. */
export const DotGrid: React.FC<{ className?: string }> = ({ className = '[mask-image:radial-gradient(ellipse_at_top_right,black_15%,transparent_65%)]' }) => (
  <div
    aria-hidden
    className={`pointer-events-none absolute inset-0 opacity-70 dark:opacity-20 ${className}`}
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

/** `LEARN • BUILD • SHIP` widely tracked uppercase line with blue dots. */
export const Eyebrow: React.FC<{ words: string[]; className?: string; center?: boolean }> = ({ words, className = '', center }) => (
  <p className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.32em] ${ink} ${center ? 'justify-center' : ''} ${className}`}>
    {words.map((w, i) => (
      <React.Fragment key={w}>
        {i > 0 && <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0A84FF]" />}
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
      <span className="text-[#0A84FF] font-light mr-2 sm:mr-4">{'{'}</span>
      {lead && <span>{lead} </span>}
      <span className="text-[#0A84FF]">{accent}</span>
      {tail && <span> {tail}</span>}
      <span className="text-[#0A84FF] font-light ml-2 sm:ml-4">{'}'}</span>
    </h2>
    {sub && <p className="mt-4 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{sub}</p>}
  </Reveal>
);

/** Separator and highlight for BraceTitle straplines. */
export const Sep = () => <span className="mx-2 sm:mx-3 text-slate-300 dark:text-slate-600">|</span>;
export const Hi: React.FC<{ children: React.ReactNode }> = ({ children }) => <span className="text-[#0066D6] dark:text-[#5AB0FF]">{children}</span>;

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
        <span className="font-semibold text-[#0A84FF]">{accent}</span>
      </>
    )}
  </Tag>
);

/** Outlined icon circle with a two-line label: dark first line, accent second line. */
export const IconLabel: React.FC<{ icon: LucideIcon; top: string; bottom: string }> = ({ icon: I, top, bottom }) => (
  <div className="flex items-center gap-3">
    <IconCircle icon={I} />
    <span className="text-[13px] leading-tight">
      <span className="block text-slate-700 dark:text-slate-300">{top}</span>
      <span className="block font-semibold text-[#0066D6] dark:text-[#5AB0FF]">{bottom}</span>
    </span>
  </div>
);

/** Outlined blue icon circle. */
export const IconCircle: React.FC<{ icon: LucideIcon; size?: 'sm' | 'md' | 'lg' }> = ({ icon: I, size = 'sm' }) => {
  const s = { sm: 'w-11 h-11 [&>svg]:w-5 [&>svg]:h-5', md: 'w-14 h-14 [&>svg]:w-6 [&>svg]:h-6', lg: 'w-16 h-16 [&>svg]:w-7 [&>svg]:h-7' }[size];
  return (
    <span className={`${s} shrink-0 rounded-full border border-[#0A84FF]/35 text-[#0A84FF] flex items-center justify-center bg-[#F3F8FF] dark:bg-transparent`}>
      <I />
    </span>
  );
};

/** Short accent bar under card titles. */
export const AccentDash: React.FC<{ color?: string; className?: string }> = ({ color = '#0A84FF', className = 'mt-4' }) => (
  <span aria-hidden className={`block w-8 h-[3px] rounded-full ${className}`} style={{ backgroundColor: color }} />
);
