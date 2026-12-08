import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { BraceTitle, btnOutline, btnPrimary, Hi, IconLabel, ink, Reveal, Sep, spring } from '../common/ui';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BrainCircuit,
  Building2,
  CalendarClock,
  Check,
  ClipboardCheck,
  Code2,
  Database,
  GitPullRequest,
  Laptop,
  LucideIcon,
  MapPin,
  MessagesSquare,
  Plus,
  Presentation,
  Rocket,
  Shuffle,
  Signal,
  Sparkles,
  Target,
  Users,
  X,
} from 'lucide-react';
import { InternshipProgram, InternshipProgramId } from '../../types';
import { internshipFaqs, internshipPrograms } from '../../data/internshipsData';

interface InternshipsViewProps {
  onApply: (programId?: InternshipProgramId) => void;
  onContact: () => void;
}

export const programIcons: Record<InternshipProgramId, LucideIcon> = {
  'gen-ai': Sparkles,
  oracle: Database,
  'full-stack': Code2,
  'ai-data-science': BrainCircuit,
};

// ------------------------------------------------------------------ hero visual
const ProgramConsole: React.FC<{ onOpen: (p: InternshipProgram) => void }> = ({ onOpen }) => {
  const [activeId, setActiveId] = useState<InternshipProgramId>('gen-ai');
  const program = internshipPrograms.find((p) => p.id === activeId)!;
  const Icon = programIcons[program.id];
  let weekCursor = 1;

  return (
    <div className="relative">
      <motion.div
        aria-hidden
        className="absolute -inset-8 rounded-[3rem] blur-3xl opacity-25"
        animate={{ backgroundColor: program.accent }}
        transition={{ duration: 0.6 }}
        style={{ backgroundColor: program.accent }}
      />

      {/* Floating proof chips */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.5 }}
        className="hidden lg:flex absolute -left-40 top-[38%] z-10 items-center gap-2.5 rounded-2xl bg-white dark:bg-[#0B1B2B] border border-slate-200/80 dark:border-slate-700 shadow-[0_18px_40px_-18px_rgba(11,26,51,0.35)] px-3.5 py-2.5"
      >
        <span className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
          <Check className="w-4 h-4" />
        </span>
        <span className="text-[12px] leading-tight">
          <span className={`block font-semibold ${ink}`}>Review approved</span>
          <span className="text-slate-500">by your mentor</span>
        </span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...spring, delay: 0.65 }}
        className="hidden sm:flex absolute -right-6 -bottom-6 z-10 items-center gap-2.5 rounded-2xl bg-white dark:bg-[#0B1B2B] border border-slate-200/80 dark:border-slate-700 shadow-[0_18px_40px_-18px_rgba(11,26,51,0.35)] px-3.5 py-2.5"
      >
        <span className="w-8 h-8 rounded-full bg-[#0A84FF]/10 text-[#0A84FF] flex items-center justify-center">
          <Rocket className="w-4 h-4" />
        </span>
        <span className="text-[12px] leading-tight">
          <span className={`block font-semibold ${ink}`}>Capstone deployed</span>
          <span className="text-slate-500">live demo link</span>
        </span>
      </motion.div>

      <div className="relative rounded-[28px] border border-slate-200/80 dark:border-white/10 bg-white/95 dark:bg-[#0A1828]/90 backdrop-blur-xl shadow-[0_40px_90px_-40px_rgba(11,26,51,0.45)] p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Choose a track</span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Admissions open
          </span>
        </div>

        {/* Segmented control: white thumb on a soft track */}
        <div role="tablist" aria-label="Internship tracks" className="grid grid-cols-4 gap-1 p-1 rounded-2xl bg-slate-100 dark:bg-[#06101B]">
          {internshipPrograms.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === activeId}
              onClick={() => setActiveId(p.id)}
              className={`relative py-2 px-1 rounded-xl text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${
                p.id === activeId ? ink : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              {p.id === activeId && (
                <motion.span layoutId="console-pill" className="absolute inset-0 rounded-xl bg-white dark:bg-[#13263B] shadow-[0_2px_8px_rgba(11,26,51,0.12)]" transition={spring} />
              )}
              <span className="relative flex items-center justify-center gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: p.accent }} />
                {p.shortName}
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={program.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ ...spring, duration: 0.3 }}
            className="pt-5"
          >
            <div className="flex items-start gap-3">
              <span className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ backgroundColor: `${program.accent}1f`, color: program.accent }}>
                <Icon className="w-6 h-6" />
              </span>
              <div className="min-w-0">
                <h3 className={`font-display font-semibold text-lg leading-tight ${ink}`}>{program.name}</h3>
                <p className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">{program.tagline}</p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-2 tabular-nums">
                <span>Week 1</span>
                <span>Week {program.durationWeeks}</span>
              </div>
              <div className="flex gap-1 h-2">
                {program.modules.map((m, i) => (
                  <motion.span
                    key={m.title}
                    className="h-full rounded-full origin-left"
                    style={{ flexGrow: m.weeks, backgroundColor: program.accent, opacity: 0.35 + (0.65 * (i + 1)) / program.modules.length }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ ...spring, delay: 0.05 * i }}
                  />
                ))}
              </div>
              <ol className="mt-4 space-y-2">
                {program.modules.map((m) => {
                  const from = weekCursor;
                  weekCursor += m.weeks;
                  return (
                    <li key={m.title} className="flex items-baseline gap-3 text-[13px]">
                      <span className="text-[11px] font-semibold text-slate-400 w-12 shrink-0 tabular-nums">
                        W{from}
                        {m.weeks > 1 ? `–${from + m.weeks - 1}` : ''}
                      </span>
                      <span className="text-slate-700 dark:text-slate-300">{m.title}</span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <button
              onClick={() => onOpen(program)}
              className="mt-5 w-full h-11 rounded-full border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:border-[#0070E0] hover:text-[#0066D6] active:scale-[0.98] transition flex items-center justify-center gap-2 cursor-pointer"
            >
              View full curriculum <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ journey strip
const journey: { icon: LucideIcon; label: string }[] = [
  { icon: ClipboardCheck, label: 'Apply' },
  { icon: BadgeCheck, label: 'Shortlisted' },
  { icon: Users, label: 'Orientation' },
  { icon: Code2, label: 'Sprints' },
  { icon: MessagesSquare, label: 'Code reviews' },
  { icon: Rocket, label: 'Capstone' },
  { icon: Presentation, label: 'Demo day' },
  { icon: Award, label: 'Certificate' },
];

const JourneyStrip: React.FC = () => {
  const [active, setActive] = useState(2);
  const inset = 50 / journey.length; // % from edge to first/last circle centre

  return (
    <div className="rounded-[28px] lg:rounded-full bg-white/95 dark:bg-[#0B1B2B]/95 backdrop-blur-xl border border-slate-200/80 dark:border-slate-800 shadow-[0_24px_60px_-28px_rgba(11,26,51,0.4)] px-3 sm:px-6 py-4 overflow-x-auto">
      <ol className="relative flex min-w-[660px]" aria-label="Your internship journey">
        <span aria-hidden className="absolute top-[18px] h-px bg-slate-200 dark:bg-slate-700" style={{ left: `${inset}%`, right: `${inset}%` }} />
        <motion.span
          aria-hidden
          className="absolute top-[17.5px] h-[2px] bg-[#0A84FF] rounded-full"
          style={{ left: `${inset}%` }}
          animate={{ width: `${(active / (journey.length - 1)) * (100 - 2 * inset)}%` }}
          transition={spring}
        />
        {journey.map((s, i) => (
          <li key={s.label} className="relative flex-1">
            <button
              type="button"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              aria-current={i === active ? 'step' : undefined}
              className="w-full flex flex-col items-center gap-1.5 rounded-xl py-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0A84FF]"
            >
              <span
                className={`relative w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-200 ${
                  i < active
                    ? 'border-[#0A84FF]/40 bg-[#EAF3FF] dark:bg-[#0A84FF]/15 text-[#0A84FF]'
                    : i === active
                      ? 'border-transparent text-white'
                      : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0B1B2B] text-slate-400'
                }`}
              >
                {i === active && (
                  <motion.span
                    layoutId="journey-active"
                    className="absolute -inset-1 rounded-full bg-[#0A84FF] shadow-[0_8px_18px_-6px_rgba(10,132,255,0.8)]"
                    transition={spring}
                  />
                )}
                <s.icon className="relative w-4 h-4" />
              </span>
              <span className={`text-[11px] font-medium whitespace-nowrap ${i === active ? `${ink} font-semibold` : 'text-slate-500'}`}>{s.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
};

// ------------------------------------------------------------------ program card
const ProgramCard: React.FC<{ program: InternshipProgram; onOpen: () => void; onApply: () => void }> = ({ program, onOpen, onApply }) => {
  const Icon = programIcons[program.id];
  return (
    <article className="group relative h-full flex flex-col rounded-[24px] bg-white dark:bg-[#0B1B2B] border border-slate-200/80 dark:border-slate-800 p-6 shadow-[0_10px_30px_-16px_rgba(11,26,51,0.18)] hover:shadow-[0_28px_60px_-24px_rgba(11,26,51,0.32)] hover:-translate-y-1 transition-[transform,box-shadow] duration-300">
      <div className="flex items-start gap-3.5">
        <span
          className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
          style={{ background: `linear-gradient(140deg, ${program.accent}2e, ${program.accent}0f)`, color: program.accent }}
        >
          <Icon className="w-7 h-7" />
        </span>
        <h3 className={`font-display font-semibold text-[1.15rem] leading-snug ${ink}`}>{program.name}</h3>
      </div>
      <span className="mt-5 block w-8 h-[3px] rounded-full" style={{ backgroundColor: program.accent }} />
      <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{program.summary}</p>

      <ul className="mt-5 space-y-2 text-[13px] text-slate-700 dark:text-slate-300">
        <li className="flex items-center gap-2">
          <CalendarClock className="w-4 h-4 text-slate-400" /> {program.durationWeeks} weeks, hands-on
        </li>
        <li className="flex items-center gap-2">
          <Signal className="w-4 h-4 text-slate-400" /> {program.level.split(' · ')[0]}
        </li>
        <li className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-slate-400" /> {program.modes.join(' · ')}
        </li>
      </ul>

      <div className="mt-auto pt-6 grid grid-cols-2 gap-2">
        <button
          onClick={onOpen}
          className="h-11 rounded-xl border border-[#0070E0]/40 text-[#0066D6] dark:text-[#5AB0FF] text-sm font-semibold hover:bg-[#0A84FF]/5 hover:border-[#0070E0] active:scale-[0.97] transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
        >
          Explore <ArrowRight className="w-4 h-4" />
        </button>
        <button
          onClick={onApply}
          className="h-11 rounded-xl bg-[#0070E0] hover:bg-[#005FC0] text-white text-sm font-semibold active:scale-[0.97] transition cursor-pointer"
        >
          Apply
        </button>
      </div>
    </article>
  );
};

// ------------------------------------------------------------------ curriculum sheet
const ProgramSheet: React.FC<{ program: InternshipProgram | null; onClose: () => void; onApply: (id: InternshipProgramId) => void }> = ({
  program,
  onClose,
  onApply,
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!program) return;
    const previous = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    // Capture phase on window: still fires if an extension or widget stops keydown propagation.
    window.addEventListener('keydown', onKey, true);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = '';
      previous?.focus();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- onClose is stable in behaviour
  }, [program]);

  let weekCursor = 1;
  const Icon = program ? programIcons[program.id] : Sparkles;
  const label = 'text-[11px] uppercase tracking-[0.16em] font-semibold text-slate-500 dark:text-slate-400';

  return (
    <AnimatePresence>
      {program && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-[#0B1A33]/35 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="program-sheet-title"
            className="absolute right-0 top-0 h-full w-full max-w-xl bg-white dark:bg-[#0B1B2B] shadow-2xl flex flex-col"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
          >
            <div className="relative px-6 sm:px-8 pt-6 pb-7 border-b border-slate-100 dark:border-slate-800" style={{ background: `linear-gradient(180deg, ${program.accent}1f, transparent)` }}>
              <div className="flex items-start justify-between gap-4">
                <span className="w-14 h-14 rounded-2xl flex items-center justify-center bg-white dark:bg-white/10 shadow-sm" style={{ color: program.accent }}>
                  <Icon className="w-7 h-7" />
                </span>
                <button
                  ref={closeRef}
                  onClick={onClose}
                  aria-label="Close curriculum"
                  className="p-2 rounded-full bg-white/80 dark:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-200 hover:bg-white active:scale-95 transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <h2 id="program-sheet-title" className={`mt-5 font-display font-semibold text-2xl sm:text-3xl tracking-[-0.03em] ${ink}`}>
                {program.name}
              </h2>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300 text-sm">{program.tagline}</p>
              <div className="mt-5 grid grid-cols-3 gap-2 text-center">
                {[
                  ['Duration', `${program.durationWeeks} weeks`],
                  ['Level', program.level.split(' · ')[0]],
                  ['Modes', program.modes.length === 3 ? 'All 3' : program.modes.join(', ')],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl bg-white dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/10 px-2 py-2.5 shadow-sm">
                    <div className="text-[10px] uppercase tracking-[0.14em] text-slate-500 font-semibold">{k}</div>
                    <div className={`text-[13px] font-semibold mt-0.5 ${ink}`}>{v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-8 overscroll-contain">
              <section>
                <h3 className={`${label} mb-4`}>Curriculum</h3>
                <ol className="relative border-l border-slate-200 dark:border-slate-800 ml-2 space-y-6">
                  {program.modules.map((m, i) => {
                    const from = weekCursor;
                    weekCursor += m.weeks;
                    return (
                      <li key={m.title} className="pl-6 relative">
                        <span className="absolute -left-[9px] top-0.5 w-[17px] h-[17px] rounded-full border-[3px] border-white dark:border-[#0B1B2B]" style={{ backgroundColor: program.accent }} />
                        <div className="text-[11px] font-semibold text-slate-500 tabular-nums">
                          Module {i + 1} · Week {from}
                          {m.weeks > 1 ? `–${from + m.weeks - 1}` : ''}
                        </div>
                        <div className={`font-semibold mt-0.5 ${ink}`}>{m.title}</div>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {m.topics.map((t) => (
                            <span key={t} className="text-[12px] px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                              {t}
                            </span>
                          ))}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              <section>
                <h3 className={`${label} mb-3`}>Capstone project</h3>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed p-4 rounded-2xl border border-slate-200 dark:border-slate-800" style={{ background: `${program.accent}0d` }}>
                  {program.capstone}
                </p>
              </section>

              <section>
                <h3 className={`${label} mb-3`}>You'll be able to</h3>
                <ul className="space-y-2">
                  {program.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                      <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: program.accent }} /> {o}
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className={`${label} mb-3`}>Tools</h3>
                <div className="flex flex-wrap gap-1.5">
                  {program.tools.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-full text-[12px] font-medium border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </section>

              <section>
                <h3 className={`${label} mb-2`}>Who it's for</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{program.eligibility}</p>
              </section>
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#0B1B2B]/90 backdrop-blur">
              <button onClick={() => onApply(program.id)} className={`${btnPrimary} w-full`}>
                Apply for {program.shortName} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

// ------------------------------------------------------------------ page data
const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Target, title: 'Apply & get shortlisted', text: 'Create your student account, pick a track and apply in five minutes. We review every application.' },
  { icon: Users, title: 'Orientation & team', text: 'A short call to understand your goals, then you join your cohort with a dedicated mentor.' },
  { icon: GitPullRequest, title: 'Build in sprints', text: 'Weekly sprints on real project briefs, with code reviews and feedback from working engineers.' },
  { icon: Rocket, title: 'Demo day & certificate', text: 'Present your capstone, receive your certificate and walk away with a portfolio you can show.' },
];

const outcomes: { icon: LucideIcon; top: string; bottom: string; text: string }[] = [
  { icon: GitPullRequest, top: 'A capstone', bottom: 'you can show', text: 'Scoped, built and deployed from a real brief, with a README, tests and a live link.' },
  { icon: MessagesSquare, top: 'Weekly mentor', bottom: 'code reviews', text: 'Line-by-line feedback on your pull requests from engineers who ship for clients.' },
  { icon: Target, top: 'Resume & mock', bottom: 'interviews', text: 'Resume review and technical mock interviews in the final weeks, focused on your track.' },
  { icon: Award, top: 'AB TechSol', bottom: 'certificate', text: 'Complete the sprints and present your capstone to earn your internship certificate.' },
];

const modes: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Laptop, title: 'Online', text: 'Live sessions, recorded recaps and remote mentoring. Learn from anywhere in India.' },
  { icon: Building2, title: 'Offline', text: 'Work alongside our team at the AB TechSol studio in Hassan, Karnataka.' },
  { icon: Shuffle, title: 'Hybrid', text: 'Online sessions during the week, in-person build days and reviews at the studio.' },
];

const stats: [string, string, string][] = [
  ['Career', 'tracks', '4'],
  ['Weeks of', 'hands-on work', '10–16'],
  ['Capstone', 'per intern', '1'],
  ['Mentor', 'code reviews', 'Weekly'],
];

// ------------------------------------------------------------------ page
export const InternshipsView: React.FC<InternshipsViewProps> = ({ onApply, onContact }) => {
  const [openProgram, setOpenProgram] = useState<InternshipProgram | null>(null);
  const scrollToPrograms = () => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-white dark:bg-[#07121F] text-slate-900 dark:text-white transition-colors">
        {/* ---------------------------------------------------------- hero */}
        <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 lg:pb-20">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: 'radial-gradient(55% 60% at 88% 18%, rgba(10,132,255,0.12), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(0,180,216,0.08), transparent 70%)' }}
          />
          <div
            aria-hidden
            className="absolute inset-0 opacity-70 dark:opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black_15%,transparent_65%)]"
            style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(11,26,51,0.13) 1px, transparent 0)', backgroundSize: '22px 22px' }}
          />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
              <div className="lg:col-span-7">
                <Reveal>
                  <p className={`flex flex-wrap items-center gap-x-3 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.32em] ${ink}`}>
                    {['Learn', 'Build', 'Ship', 'Grow'].map((w, i) => (
                      <React.Fragment key={w}>
                        {i > 0 && <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0A84FF]" />}
                        <span>{w}</span>
                      </React.Fragment>
                    ))}
                  </p>
                </Reveal>
                <Reveal delay={0.05}>
                  <h1 className={`mt-6 font-display font-light text-[2.9rem] leading-[1] sm:text-[4rem] lg:text-[4.6rem] tracking-[-0.055em] ${ink}`}>
                    Don't just learn
                    <br />
                    tech. <span className="font-semibold text-[#0A84FF]">Ship it.</span>
                  </h1>
                </Reveal>
                <Reveal delay={0.1}>
                  <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                    Mentor-led internships in <span className={`font-semibold ${ink}`}>Generative AI, Oracle, Full Stack</span> and{' '}
                    <span className={`font-semibold ${ink}`}>AI &amp; Data Science</span>. Build real projects with our engineers and leave with a portfolio, not just a
                    certificate.
                  </p>
                </Reveal>
                <Reveal delay={0.15}>
                  <div className="mt-9 flex flex-col sm:flex-row gap-3">
                    <button onClick={() => onApply()} className={btnPrimary}>
                      Start your internship <ArrowRight className="w-4 h-4" />
                    </button>
                    <button onClick={scrollToPrograms} className={btnOutline}>
                      Explore programs
                    </button>
                  </div>
                </Reveal>
                <Reveal delay={0.2}>
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <IconLabel icon={MapPin} top="Online · Offline" bottom="& Hybrid" />
                    <IconLabel icon={CalendarClock} top="10–16 week" bottom="tracks" />
                    <IconLabel icon={Award} top="Certificate" bottom="+ capstone" />
                  </div>
                </Reveal>
              </div>
              <Reveal delay={0.1} className="lg:col-span-5 lg:pl-6">
                <ProgramConsole onOpen={setOpenProgram} />
              </Reveal>
            </div>

            <Reveal delay={0.25} className="mt-16 lg:mt-20">
              <JourneyStrip />
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------- stats */}
        <section className="pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="rounded-[28px] bg-gradient-to-br from-[#EEF5FF] via-[#F5F9FF] to-[#EAF7FB] dark:from-[#0B1B2B] dark:via-[#0B1B2B] dark:to-[#0B1B2B] border border-[#0A84FF]/10 dark:border-slate-800 px-6 py-10 sm:px-10 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
                {stats.map(([a, b, value], i) => (
                  <div key={value} className={`text-center ${i < 3 ? 'lg:border-r border-[#0A84FF]/15 dark:border-slate-700' : ''}`}>
                    <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-slate-600 dark:text-slate-400 leading-snug">
                      {a}
                      <br />
                      {b}
                    </div>
                    <div className="mt-3 inline-flex px-4 py-1.5 rounded-xl bg-[#0070E0] text-white font-display font-semibold text-2xl sm:text-[1.75rem] tabular-nums shadow-[0_12px_26px_-14px_rgba(0,112,224,0.9)]">
                      {value}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------- programs */}
        <section id="programs" className="scroll-mt-24 py-24 lg:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BraceTitle
              lead="Our"
              accent="Programs"
              sub={
                <>
                  4 tracks
                  <Sep />1 standard: <Hi>ship real work</Hi>
                  <Sep />
                  Online · Offline · Hybrid
                </>
              }
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {internshipPrograms.map((p, i) => (
                <Reveal key={p.id} delay={0.05 * i} className="h-full">
                  <ProgramCard program={p} onOpen={() => setOpenProgram(p)} onApply={() => onApply(p.id)} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- how it works */}
        <section className="py-24 lg:py-28 bg-[#F6F9FD] dark:bg-[#081524] border-y border-slate-100 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BraceTitle
              lead="How it"
              accent="Works"
              sub={
                <>
                  Apply <Sep /> Build in sprints <Sep /> <Hi>Demo day</Hi>
                </>
              }
            />
            <div className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              <motion.div
                aria-hidden
                className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] border-t-2 border-dashed border-[#0A84FF]/30 origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ type: 'spring', bounce: 0, duration: 1.2 }}
              />
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={0.12 * i} className="relative text-center">
                  <span className="relative z-10 mx-auto w-16 h-16 rounded-full bg-white dark:bg-[#0B1B2B] border-2 border-[#0A84FF]/25 text-[#0A84FF] flex items-center justify-center shadow-[0_14px_30px_-16px_rgba(10,132,255,0.6)]">
                    <s.icon className="w-7 h-7" />
                    <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#0070E0] text-white text-[11px] font-semibold flex items-center justify-center tabular-nums ring-2 ring-white dark:ring-[#081524]">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className={`mt-5 font-display font-semibold text-lg ${ink}`}>{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-[16rem] mx-auto">{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- outcomes */}
        <section className="relative py-24 lg:py-32 overflow-hidden">
          <div
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-2/3 opacity-60 dark:opacity-20 [mask-image:linear-gradient(to_top,black,transparent)]"
            style={{
              backgroundImage: 'linear-gradient(to right, rgba(11,26,51,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,26,51,0.06) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal className="text-center max-w-4xl mx-auto">
              <h2 className={`font-display font-bold text-[2.3rem] sm:text-5xl lg:text-[3.6rem] leading-[1.02] tracking-[-0.045em] ${ink}`}>
                Leave with proof,
                <br />
                not just a <span className="text-[#0A84FF]">certificate</span>
              </h2>
              <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Every intern ships a capstone, gets weekly code reviews and finishes <Hi>ready for interviews</Hi>.
              </p>
              <button onClick={() => onApply()} className={`${btnOutline} mt-8`}>
                Apply now <ArrowRight className="w-4 h-4" />
              </button>
            </Reveal>

            <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {outcomes.map((o, i) => (
                <Reveal key={o.bottom} delay={0.06 * i} className="h-full">
                  <div className="h-full rounded-[22px] bg-white/90 dark:bg-[#0B1B2B] backdrop-blur border border-slate-200/80 dark:border-slate-800 p-6 shadow-[0_10px_30px_-18px_rgba(11,26,51,0.2)]">
                    <IconLabel icon={o.icon} top={o.top} bottom={o.bottom} />
                    <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{o.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- modes */}
        <section className="py-24 lg:py-28 bg-[#F6F9FD] dark:bg-[#081524] border-y border-slate-100 dark:border-slate-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BraceTitle
              lead="Learning"
              accent="Modes"
              sub={
                <>
                  Online <Sep /> Offline: <Hi>Hassan studio</Hi> <Sep /> Hybrid
                </>
              }
            />
            <div className="grid md:grid-cols-3 gap-5">
              {modes.map((m, i) => (
                <Reveal key={m.title} delay={0.05 * i} className="h-full">
                  <div className="h-full rounded-[24px] p-8 bg-white dark:bg-[#0B1B2B] border border-slate-200/80 dark:border-slate-800 text-center shadow-[0_10px_30px_-18px_rgba(11,26,51,0.2)] hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(11,26,51,0.3)] transition-[transform,box-shadow] duration-300">
                    <span className="mx-auto w-16 h-16 rounded-full border border-[#0A84FF]/35 text-[#0A84FF] flex items-center justify-center bg-[#F3F8FF] dark:bg-transparent">
                      <m.icon className="w-7 h-7" />
                    </span>
                    <h3 className={`mt-5 font-display font-semibold text-xl ${ink}`}>{m.title}</h3>
                    <span className="mt-3 mx-auto block w-8 h-[3px] rounded-full bg-[#0A84FF]" />
                    <p className="mt-4 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{m.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- FAQ */}
        <section className="py-24 lg:py-28">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <BraceTitle lead="Your" accent="Questions" sub="Everything about applying, modes and certificates" />
            <div className="space-y-3">
              {internshipFaqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#0B1B2B] open:border-[#0A84FF]/30 open:shadow-[0_16px_40px_-24px_rgba(11,26,51,0.35)] transition-[box-shadow,border-color]"
                >
                  <summary className={`flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold ${ink} [&::-webkit-details-marker]:hidden`}>
                    {f.q}
                    <span className="w-8 h-8 shrink-0 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#0A84FF] transition-transform duration-200 group-open:rotate-45">
                      <Plus className="w-4 h-4" />
                    </span>
                  </summary>
                  <p className="px-6 pb-5 -mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------- CTA */}
        <section className="pb-24 lg:pb-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0A84FF] to-[#0057C2] text-white px-8 py-14 sm:px-14 sm:py-16">
                <div aria-hidden className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '20px 20px' }} />
                <div aria-hidden className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-white/15 blur-3xl" />
                <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="max-w-xl">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80">2027 cohorts · admissions open</p>
                    <h2 className="mt-3 font-display font-semibold text-3xl sm:text-[2.6rem] tracking-[-0.04em] leading-[1.05]">Your internship starts with one application.</h2>
                    <p className="mt-3 text-white/85">Create your account, apply in minutes and track your status in the Student Portal.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                    <button
                      onClick={() => onApply()}
                      className="h-12 px-7 rounded-full bg-white text-[#0057C2] font-semibold hover:bg-slate-50 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.35)] active:scale-[0.97] transition inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Apply now <ArrowRight className="w-4 h-4" />
                    </button>
                    <button onClick={onContact} className="h-12 px-7 rounded-full border border-white/40 hover:bg-white/10 font-semibold active:scale-[0.97] transition cursor-pointer">
                      Talk to us
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>

      <ProgramSheet
        program={openProgram}
        onClose={() => setOpenProgram(null)}
        onApply={(id) => {
          setOpenProgram(null);
          onApply(id);
        }}
      />
    </MotionConfig>
  );
};
