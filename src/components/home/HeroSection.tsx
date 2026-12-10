import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FlaskConical,
  LifeBuoy,
  Lightbulb,
  LucideIcon,
  Map,
  PenTool,
  Rocket,
  Search,
  TrendingUp,
} from 'lucide-react';
import { PageId } from '../../types';
import { btnOutline, btnPrimary, Eyebrow, Skyline, spring } from '../common/ui';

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

/** Dhee's journey timing: walker, progress line and sun all travel on the same 900ms curve. */
const journeyEase = { duration: 0.9, ease: [0.22, 0.8, 0.3, 1] as const };

/** Small walking figure that travels along the journey bar. */
const Walker = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="13" cy="4" r="2" fill="currentColor" stroke="none" />
    <path d="M12.5 7.5 11 14l-3.5 7M11 14l3.5 2.5 1.5 4.5M12.5 7.5l3.5 3 3 .5M12.5 7.5 9 10l-2.5 3" />
  </svg>
);

/** Right-hand scene: sky gradient, line-art skyline and a card for the active journey step. */
const JourneyScene: React.FC<{ index: number }> = ({ index }) => {
  const step = journey[index];
  const Icon = step.icon;
  const reduce = useReducedMotion();
  const t = index / (journey.length - 1);
  return (
    <div className="relative h-[340px] sm:h-[420px] lg:h-[470px] rounded-[32px] overflow-hidden border border-[#BAE6FD]/70 bg-gradient-to-b from-[#E0F2FE] via-[#F0F9FF] to-white">
      <div aria-hidden className="absolute -top-24 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full bg-[radial-gradient(closest-side,rgba(14,165,233,0.28),transparent)]" />
      {/* A sun that arcs across the sky as the journey moves from Idea to Grow */}
      <motion.div
        aria-hidden
        className="absolute w-36 h-36 -ml-18 -mt-18 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,1),rgba(186,230,253,0.65)_55%,transparent)]"
        initial={false}
        animate={{ left: `${10 + t * 80}%`, top: `${46 - Math.sin(Math.PI * t) * 30}%` }}
        transition={reduce ? { duration: 0 } : journeyEase}
      />
      <Skyline className="absolute inset-x-0 bottom-0 w-full h-[62%] text-[#7DD3FC]" fillClassName="fill-[#F7FCFF]" />

      {/* Ribbon with the current step, like a stage marker */}
      <div className="absolute top-5 right-0 z-10">
        <AnimatePresence mode="wait">
          <motion.span
            key={step.label}
            initial={{ opacity: 0, x: '115%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 pl-6 pr-5 h-10 text-[13px] font-semibold text-white bg-[#027DBC] [clip-path:polygon(14px_0,100%_0,100%_100%,14px_100%,0_50%)]"
          >
            {step.label}
          </motion.span>
        </AnimatePresence>
      </div>

      <div className="absolute inset-0 flex items-center justify-center p-5 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={spring}
            className="w-full max-w-[400px] rounded-[24px] bg-white/90 backdrop-blur-md border border-white p-6 sm:p-7 shadow-[0_30px_60px_-30px_rgba(11,26,51,0.45)]"
          >
            <div className="flex items-center gap-4">
              <motion.span
                initial={{ scale: 0.35, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', bounce: 0.3, duration: 0.6, delay: 0.1 }}
                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0EA5E9] to-[#027DBC] text-white flex items-center justify-center shadow-[0_14px_26px_-12px_rgba(2,125,188,0.8)]"
              >
                <Icon className="w-7 h-7" />
              </motion.span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Step {String(index + 1).padStart(2, '0')} of {String(journey.length).padStart(2, '0')}
                </p>
                <p className="font-display font-semibold text-2xl tracking-[-0.03em] text-[#0B1A33]">{step.label}</p>
              </div>
            </div>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600">{step.text}</p>
            <div className="mt-5 h-1.5 rounded-full bg-[#E0F2FE] overflow-hidden">
              <motion.span
                className="block h-full rounded-full bg-gradient-to-r from-[#0EA5E9] to-[#027DBC]"
                initial={false}
                animate={{ width: `${((index + 1) / journey.length) * 100}%` }}
                transition={spring}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <span className="hidden sm:inline-flex absolute left-5 bottom-5 items-center gap-2 rounded-full bg-white/90 border border-slate-200/80 px-3.5 py-2 text-[12px] font-semibold text-[#0B1A33] shadow-sm">
        <CheckCircle2 className="w-4 h-4 text-emerald-500" /> 100% code &amp; IP ownership
      </span>
    </div>
  );
};

/** Bottom bar: every step of the journey, clickable, with a progress line. */
const JourneyBar: React.FC<{ index: number; onSelect: (i: number) => void }> = ({ index, onSelect }) => (
  <div className="relative mt-10 z-10 rounded-[28px] bg-white border border-slate-200/80 shadow-[0_24px_60px_-30px_rgba(11,26,51,0.35)] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
    <ol className="relative min-w-[760px] grid grid-cols-9 px-4 pt-11 pb-4" aria-label="Project journey">
      <span aria-hidden className="absolute left-[calc(100%/18+16px)] right-[calc(100%/18+16px)] top-[61px] h-[2px] bg-[#E0F2FE]" />
      <motion.span
        aria-hidden
        className="absolute left-[calc(100%/18+16px)] right-[calc(100%/18+16px)] top-[61px] h-[2px] bg-[#0EA5E9] origin-left shadow-[0_0_10px_rgba(56,189,248,0.9)]"
        initial={false}
        animate={{ scaleX: index / (journey.length - 1) }}
        transition={journeyEase}
      />
      {journey.map(({ icon: Icon, label }, i) => {
        const active = i === index;
        const done = i < index;
        return (
          <li key={label} className="relative flex justify-center">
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
                {active && <motion.span layoutId="journey-dot" transition={spring} className="absolute -inset-1 rounded-full bg-[#027DBC] shadow-[0_0_0_5px_rgba(14,165,233,0.16),0_8px_18px_-8px_rgba(2,125,188,0.9)]" />}
                {active && (
                  <motion.span
                    layoutId="journey-walker"
                    aria-hidden
                    transition={journeyEase}
                    className="absolute -top-8 left-1/2 -ml-2.5 text-[#0596D9]"
                  >
                    <span className="block motion-safe:animate-[walker-bob_.65s_ease-in-out_infinite_alternate]">
                      <Walker />
                    </span>
                  </motion.span>
                )}
                <Icon className="relative w-4 h-4" />
              </span>
              <span className={`text-[12px] font-semibold transition-colors ${active ? 'text-[#027DBC]' : 'text-slate-600'}`}>{label}</span>
            </button>
          </li>
        );
      })}
    </ol>
  </div>
);

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate, onOpenEstimator }) => {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % journey.length), 3600);
    return () => clearInterval(t);
  }, [auto, reduce]);

  const select = (i: number) => {
    setAuto(false); // the visitor took control; stop auto-advancing
    setIndex(i);
  };

  return (
    <section className="relative overflow-hidden bg-white pt-28 lg:pt-32 pb-14 lg:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <Eyebrow words={['Idea', 'Build', 'Launch', 'Grow']} />
            <h1 className="mt-6 font-display font-light leading-[1.02] tracking-[-0.055em] text-[#0B1A33] text-[2.9rem] sm:text-[4rem] lg:text-[4.4rem]">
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
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring, duration: 0.9, delay: 0.2 }}
          >
            <JourneyScene index={index} />
          </motion.div>
        </div>
        <div className="lg:px-10">
          <JourneyBar index={index} onSelect={select} />
        </div>
      </div>
    </section>
  );
};
