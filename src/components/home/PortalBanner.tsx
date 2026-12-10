import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check, ListChecks, MailCheck, Send, ShieldCheck } from 'lucide-react';
import { internshipPrograms, programById } from '../../data/internshipsData';
import { InternshipApplication, PageId } from '../../types';
import { programIcons } from '../views/InternshipsView';
import { IconLabel, Reveal, Skyline, btnOutline, ink } from '../common/ui';

// Every feature here exists in StudentPortalView / internshipService; keep it that way.
const features = [
  { icon: MailCheck, top: 'Verified email', bottom: 'sign-in' },
  { icon: Send, top: 'Apply to any of', bottom: `${internshipPrograms.length} tracks` },
  { icon: ListChecks, top: 'Track your', bottom: 'application status' },
  { icon: ShieldCheck, top: 'Visible only to', bottom: 'you & admissions' },
];

// Same steps, same order as the portal's StatusTrack.
const STEPS: InternshipApplication['status'][] = ['Applied', 'Shortlisted', 'Enrolled', 'Completed'];
const LAST = 2; // the sample ticks up to Enrolled; Completed stays ahead
const demo = programById('full-stack')!;
const DemoIcon = programIcons[demo.id];

/** Small sample application card whose status ticks Applied → Shortlisted → Enrolled once it scrolls into view. */
const StatusCard: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [ticked, setTicked] = useState(-1);

  useEffect(() => {
    if (!inView || reduce) return;
    const timers = [0, 1, 2].map((i) => setTimeout(() => setTicked(i), 500 + i * 650));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduce]);

  const step = reduce ? LAST : ticked;

  return (
    <motion.div
      ref={ref}
      role="img"
      aria-label={`Sample Student Portal card: a ${demo.name} application moving from Applied to Shortlisted to Enrolled.`}
      className="relative w-full max-w-[360px] rounded-[20px] bg-white border border-slate-200/80 p-4 sm:p-5 text-left shadow-[0_24px_50px_-28px_rgba(11,26,51,0.45)]"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', bounce: 0.15, duration: 0.9 }}
    >
      <div className="flex items-center gap-3">
        <span className="shrink-0 w-10 h-10 rounded-xl grid place-items-center" style={{ backgroundColor: `${demo.accent}1f`, color: demo.accent }}>
          <DemoIcon className="w-5 h-5" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className={`block text-[14px] font-semibold truncate ${ink}`}>{demo.name}</span>
          <span className="block mt-0.5 text-[12px] text-slate-500">Hybrid · {demo.durationWeeks} weeks</span>
        </span>
      </div>
      <ol className="mt-4 grid grid-cols-4 gap-2">
        {STEPS.map((s, i) => (
          <li key={s}>
            <span className="block h-1.5 rounded-full bg-slate-200 overflow-hidden">
              <motion.span
                className="block h-full rounded-full bg-[#0596D9] origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: i <= step ? 1 : 0 }}
                transition={{ type: 'spring', bounce: 0, duration: 0.55 }}
              />
            </span>
            <span className={`mt-1.5 block text-[11px] font-semibold transition-colors duration-300 ${i <= step ? ink : 'text-slate-500'}`}>{s}</span>
          </li>
        ))}
      </ol>
      {/* Badge pops when the last tick lands */}
      <motion.span
        className="absolute -top-3.5 right-4 inline-flex items-center gap-1.5 rounded-full bg-[#027DBC] pl-1.5 pr-3 py-1 text-[12px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(2,125,188,0.9)]"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={step >= LAST ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
        transition={{ type: 'spring', bounce: 0.45, duration: 0.5 }}
      >
        <span className="w-4 h-4 rounded-full bg-white/20 grid place-items-center">
          <Check className="w-3 h-3" strokeWidth={3.5} />
        </span>
        Status updated
      </motion.span>
    </motion.div>
  );
};

/** Home-page Student Portal banner: centred headline, CTAs, four real features, and a line-art city along the bottom. */
export const PortalBanner: React.FC<{ onNavigate: (page: PageId) => void }> = ({ onNavigate }) => (
  <section className="relative overflow-hidden bg-white pt-24 lg:pt-28">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <Reveal>
        <h2 className={`font-display font-bold text-[2.3rem] sm:text-5xl lg:text-6xl leading-[1.04] tracking-[-0.045em] ${ink}`}>
          From Applied to Enrolled,{' '}
          <br className="hidden sm:inline" />
          In One <span className="text-[#0596D9]">Student Portal</span>
        </h2>
        <p className="mt-6 max-w-2xl mx-auto text-[16px] sm:text-[18px] leading-relaxed text-slate-600">
          One account for all {internshipPrograms.length} internship tracks.{' '}
          <span className="font-semibold text-[#027DBC]">Apply in minutes and watch your status update</span> as our admissions team reviews it.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
          <button type="button" onClick={() => onNavigate('student')} className={btnOutline}>
            Open Student Portal <ArrowUpRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('internships')}
            className="inline-flex items-center gap-1.5 h-12 text-[15px] font-semibold text-[#027DBC] hover:text-[#0369A1] hover:underline underline-offset-4 active:scale-[0.97] transition cursor-pointer"
          >
            Explore programs <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <ul className="mt-14 mx-auto grid w-fit grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-6 text-left">
          {features.map((f) => (
            <li key={f.top}>
              <IconLabel icon={f.icon} top={f.top} bottom={f.bottom} />
            </li>
          ))}
        </ul>
      </Reveal>
    </div>

    {/* Faint sketch city: a mirrored pale back row, a sky front row, the sample card standing in front */}
    <div className="relative mt-14 h-64 sm:h-80">
      <Skyline className="absolute inset-x-0 bottom-0 w-full h-full text-slate-200 -scale-x-100" fillClassName="fill-white" />
      <Skyline className="absolute inset-x-0 bottom-0 w-full h-36 sm:h-48 text-[#BAE6FD]" fillClassName="fill-white" />
      <div className="relative flex justify-center px-4 pt-6 sm:pt-10">
        <StatusCard />
      </div>
    </div>
  </section>
);
