import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  HelpCircle,
  LucideIcon,
  MessageCircle,
  Mic,
  Send,
  TrendingUp,
  UserCheck,
  Users,
} from 'lucide-react';
import { PageId } from '../../types';
import { btnOutline, btnPrimary, Eyebrow, spring } from '../common/ui';
import { MiniGirl } from './hero/Person';
import { SCENE_H, SCENE_W, scenes } from './hero/scenes';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenEstimator: () => void;
}

const headline = [{ text: 'Your Vision.' }, { text: 'Our Technology.' }, { text: 'Real Results.', accent: true }];

// An intern's journey at AB TechSol, told in twelve illustrated steps.
const journey: { icon: LucideIcon; label: string; text: string }[] = [
  { icon: HelpCircle, label: 'Confused', text: 'Degree nearly done, but which skills matter, which role fits, and where do you even start?' },
  { icon: Compass, label: 'Discover AB TechSol', text: 'She finds AB TechSol, where interns learn on the same stack the studio ships for clients.' },
  { icon: MessageCircle, label: 'Counselling', text: 'A short orientation call matches her goals to the right track and a clear roadmap.' },
  { icon: BookOpen, label: 'Learn Skills', text: 'Mentor-led modules take her from the foundations to real frameworks, one sprint at a time.' },
  { icon: Code2, label: 'Practice Coding', text: 'Every module ends in code: exercises, tests and a real Git and code-review workflow.' },
  { icon: Users, label: 'Build Projects', text: 'She ships a team capstone: plan, design, develop, test and deploy.' },
  { icon: UserCheck, label: 'Clarify Doubts', text: 'Stuck? A mentor reviews her code and explains the why, not just the fix.' },
  { icon: Mic, label: 'Communication', text: 'She presents her capstone and explains her code to the room.' },
  { icon: Send, label: 'Apply for Jobs', text: 'She applies with a portfolio project and an AB TechSol certificate behind her.' },
  { icon: Briefcase, label: 'Face Interviews', text: 'In interviews she walks through code she actually wrote and shipped.' },
  { icon: Award, label: 'Get Hired', text: 'Real projects, real confidence, and the offer letter arrives.' },
  { icon: TrendingUp, label: 'Build a Career', text: 'From first commit to a career in tech, and she keeps building.' },
];

/** Dhee's journey timing: walker, progress line and scenery all travel on the same 900ms curve. */
const journeyEase = { duration: 0.9, ease: [0.22, 0.8, 0.3, 1] as const };

/** Dhee-style image animation: each stage is its own illustration that crossfades in while slowly settling from a zoom. */
const JourneyScene: React.FC<{ index: number; base: number }> = ({ index, base }) => {
  const reduce = useReducedMotion();
  const Stage = scenes[index];
  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={index}
        className="absolute inset-0"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, transition: { duration: reduce ? 0.2 : 0.9 } }}
        transition={{ opacity: { duration: reduce ? 0.2 : 0.9 }, scale: { duration: 5, ease: [0.22, 0.8, 0.3, 1] } }}
      >
        <svg viewBox={`0 0 ${SCENE_W} ${SCENE_H}`} preserveAspectRatio="xMaxYMax slice" className="absolute inset-0 w-full h-full" aria-hidden>
          <Stage b={base} />
        </svg>
      </motion.div>
    </AnimatePresence>
  );
};

/** Bottom bar: every step of the journey, clickable, with arrows and a progress line. */
const JourneyBar: React.FC<{ index: number; onSelect: (i: number) => void }> = ({ index, onSelect }) => {
  const scroller = useRef<HTMLDivElement>(null);
  // On narrow screens the bar scrolls; keep the current step centred in it (the page itself never scrolls).
  useEffect(() => {
    const el = scroller.current;
    const li = el?.querySelectorAll('li')[index];
    if (!el || !li || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: li.offsetLeft - el.clientWidth / 2 + li.offsetWidth / 2, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, [index]);
  const arrow =
    'shrink-0 w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-600 flex items-center justify-center shadow-sm hover:text-[#027DBC] hover:border-[#0596D9] active:scale-95 transition cursor-pointer';
  return (
    <div className="relative mt-6 z-10 flex items-center gap-1 sm:gap-2 rounded-[28px] bg-white border border-slate-200/80 shadow-[0_24px_60px_-30px_rgba(11,26,51,0.35)] px-2 sm:px-3">
      <button type="button" aria-label="Previous journey step" className={arrow} onClick={() => onSelect((index - 1 + journey.length) % journey.length)}>
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div ref={scroller} className="flex-1 min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ol className="relative min-w-[980px] grid grid-cols-12 px-2 pt-11 pb-4" aria-label="Intern journey">
          <span aria-hidden className="absolute left-[calc(100%/24+8px)] right-[calc(100%/24+8px)] top-[61px] h-[2px] bg-[#E0F2FE]" />
          <motion.span
            aria-hidden
            className="absolute left-[calc(100%/24+8px)] right-[calc(100%/24+8px)] top-[61px] h-[2px] bg-[#0EA5E9] origin-left shadow-[0_0_10px_rgba(56,189,248,0.9)]"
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
                  className="group flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-none text-center"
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
                          <MiniGirl />
                        </span>
                      </motion.span>
                    )}
                    <Icon className="relative w-4 h-4" />
                  </span>
                  <span className={`text-[11.5px] leading-tight font-semibold transition-colors ${active ? 'text-[#027DBC]' : 'text-slate-600'}`}>{name}</span>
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
  const [auto, setAuto] = useState(true);
  const reduce = useReducedMotion();
  const first = useRef(true);

  const go = (target: number) => {
    if (target === index) return;
    first.current = false;
    setIndex(target);
  };

  useEffect(() => {
    if (!auto || reduce) return;
    const t = setTimeout(() => go((index + 1) % journey.length), 4800);
    return () => clearTimeout(t);
  });

  const select = (i: number) => {
    setAuto(false); // the visitor took control; stop auto-advancing
    go(i);
  };

  const label = journey[index].label;
  // Stage props wait for the page intro on first view, and for the crossfade after that.
  const base = first.current ? 1 : 0.5;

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
            className="relative mt-10 aspect-[4/3] sm:aspect-[8/5] rounded-[26px] overflow-hidden border border-[#BAE6FD]/70 lg:mt-0 lg:aspect-auto lg:rounded-none lg:border-0 lg:absolute lg:top-0 lg:bottom-0 lg:left-[30%] lg:right-[calc(-1*max(2rem,(100vw-80rem)/2+2rem))]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            {/* Only the artwork fades into the page (left, top and bottom edges); the tag and caption stay crisp */}
            <div className="absolute inset-0 lg:[mask-image:linear-gradient(to_right,transparent,black_24%),linear-gradient(to_bottom,transparent,black_12%,black_90%,transparent)] lg:[mask-composite:intersect] lg:[-webkit-mask-composite:source-in]">
              <JourneyScene index={index} base={base} />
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

            {/* Desktop: the picture tells the step (like Dhee); the caption is for screen readers. Phones show it below. */}
            <p className="sr-only" aria-live="polite">
              Step {index + 1} of {journey.length}: {journey[index].label}. {journey[index].text}
            </p>
          </motion.div>
          <div className="lg:hidden mt-4" aria-hidden>
            <StepCaption index={index} />
          </div>
        </div>
        <JourneyBar index={index} onSelect={select} />
      </div>
    </section>
  );
};
