import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, CheckCircle, CheckCircle2, Code, Map, PenTool, Rocket, Search, ShieldCheck } from 'lucide-react';
import { BraceTitle, Hi, IconCircle, Reveal, Sep, btnPrimary, card, ink, spring, tintPanel } from '../common/ui';

interface ProcessSectionProps {
  onStartProject: () => void;
}

const steps = [
  {
    num: '01',
    title: 'Discover',
    tagline: 'Understand the business problem and operational reality.',
    desc: 'We conduct in-depth discovery sessions with your stakeholders to map user workflows, identify operational bottlenecks, and establish measurable project benchmarks.',
    deliverables: ['Stakeholder interview summaries', 'Target user personas', 'Requirement traceability matrix'],
    icon: Search,
  },
  {
    num: '02',
    title: 'Plan',
    tagline: 'Define technical architecture, scope boundaries, and sprint roadmaps.',
    desc: 'Our senior engineers map the database entity relationships, choose the optimal technology stack, define API contracts, and structure the sprint schedule.',
    deliverables: ['Database ER diagrams', 'System architecture specification', 'Itemized sprint roadmap'],
    icon: Map,
  },
  {
    num: '03',
    title: 'Design',
    tagline: 'Create intuitive user journeys and interactive prototypes.',
    desc: 'We design clear wireframes and high-fidelity interactive prototypes in Figma, establishing responsive layout rules and WCAG AA accessibility standards.',
    deliverables: ['Clickable Figma prototype', 'Design system tokens', 'Responsive layout specifications'],
    icon: PenTool,
  },
  {
    num: '04',
    title: 'Develop',
    tagline: 'Build clean, strictly typed, modular code.',
    desc: 'Our full-stack team writes modular TypeScript, React, and backend code in agile two-week sprints with automated linting, unit tests, and continuous integration.',
    deliverables: ['Modular component codebase', 'Secure REST/GraphQL endpoints', 'Bi-weekly demo builds'],
    icon: Code,
  },
  {
    num: '05',
    title: 'Test',
    tagline: 'Rigorous quality assurance, cross-device verification, and security testing.',
    desc: 'We subject the application to cross-browser testing, mobile device viewport validation, simulated edge-case inputs, and OWASP security vulnerability assessments.',
    deliverables: ['Automated test coverage reports', 'Cross-browser compatibility audit', 'Performance benchmark report'],
    icon: CheckCircle,
  },
  {
    num: '06',
    title: 'Deploy',
    tagline: 'Production rollout with zero downtime and global edge CDN.',
    desc: 'We package the software into Docker containers, configure your cloud infrastructure, install SSL certificates, set up automated daily backups, and launch.',
    deliverables: ['Production cloud setup', 'Automated CI/CD pipelines', 'Complete source code transfer'],
    icon: Rocket,
  },
  {
    num: '07',
    title: 'Support',
    tagline: 'Continuous monitoring, security updates, and evolution.',
    desc: 'Post-launch, our team monitors server health, applies security patches, tracks real-world user performance, and provides scheduled engineering hours for iterations.',
    deliverables: ['24/7 uptime monitoring alerts', 'Scheduled security maintenance', 'Priority bug resolution'],
    icon: ShieldCheck,
  },
];

const total = String(steps.length).padStart(2, '0');

export const ProcessSection: React.FC<ProcessSectionProps> = ({ onStartProject }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const reduce = useReducedMotion();
  const current = steps[activeStep];

  return (
    <section id="process-section" className="py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BraceTitle
          lead="Our"
          accent="Process"
          sub={
            <>
              {steps.length} steps
              <Sep />
              Sign-off at <Hi>every milestone</Hi>
              <Sep />
              Discovery to support
            </>
          }
        />

        {/* Journey: numbered circles on a thin line; the active circle glides between steps */}
        <Reveal>
          <div className="rounded-[28px] bg-white border border-slate-200/80 shadow-[0_24px_60px_-30px_rgba(11,26,51,0.35)] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <ol className="relative min-w-[640px] grid grid-cols-7 px-4 pt-5 pb-4" aria-label="Project process steps">
              <span aria-hidden className="absolute left-[calc((100%_-_32px)/14_+_16px)] right-[calc((100%_-_32px)/14_+_16px)] top-[39px] h-[2px] bg-[#E0F2FE]" />
              <motion.span
                aria-hidden
                className="absolute left-[calc((100%_-_32px)/14_+_16px)] right-[calc((100%_-_32px)/14_+_16px)] top-[39px] h-[2px] bg-[#0EA5E9] origin-left"
                initial={false}
                animate={{ scaleX: activeStep / (steps.length - 1) }}
                transition={spring}
              />
              {steps.map((step, idx) => {
                const active = idx === activeStep;
                const done = idx < activeStep;
                return (
                  <li key={step.num} className="relative flex justify-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        setActiveStep(idx);
                        // On phones the journey scrolls sideways; keep the chosen step in view.
                        e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
                      }}
                      aria-current={active ? 'step' : undefined}
                      className="group flex flex-col items-center gap-2 cursor-pointer focus-visible:outline-none active:scale-[0.97] transition-transform"
                    >
                      <span
                        className={`relative w-10 h-10 rounded-full flex items-center justify-center border text-[13px] font-semibold transition-colors duration-300 group-focus-visible:ring-2 group-focus-visible:ring-[#0596D9] group-focus-visible:ring-offset-2 ${
                          active
                            ? 'border-transparent text-white'
                            : done
                              ? 'border-[#0596D9] bg-white text-[#027DBC]'
                              : 'border-slate-300 bg-white text-slate-600 group-hover:border-[#0596D9] group-hover:text-[#027DBC]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="process-dot"
                            transition={spring}
                            className="absolute -inset-1 rounded-full bg-[#027DBC] shadow-[0_8px_18px_-8px_rgba(2,125,188,0.9)]"
                          />
                        )}
                        <span className="relative">{step.num}</span>
                      </span>
                      <span className={`text-[13px] font-semibold transition-colors ${active ? 'text-[#027DBC]' : 'text-slate-600'}`}>{step.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>

        {/* Detail panel for the active step */}
        <Reveal className="mt-8">
          <div className={`${card} p-6 sm:p-10`}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 min-w-0">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.num}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={spring}
                  >
                    <div className="flex items-center gap-4">
                      <IconCircle icon={current.icon} size="md" />
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                          Step {current.num} of {total}
                        </p>
                        <h3 className={`font-display font-semibold text-2xl tracking-[-0.03em] ${ink}`}>{current.title}</h3>
                      </div>
                    </div>
                    <p className={`mt-5 text-[17px] font-medium leading-snug ${ink}`}>{current.tagline}</p>
                    <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{current.desc}</p>
                    <p className="mt-6 mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">What you receive</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {current.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-2 rounded-xl border border-[#E0F2FE] bg-[#F5FBFF] px-3 py-2.5 text-[13px] text-slate-700">
                          <CheckCircle2 className="w-4 h-4 mt-px text-[#0596D9] shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={`lg:col-span-4 ${tintPanel} p-6 sm:p-7 text-center`}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Predictable delivery</p>
                <p className={`mt-2 font-display font-semibold text-[1.75rem] tracking-[-0.03em] ${ink}`}>
                  No <span className="text-[#0596D9]">guesswork</span>
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  Every stage gets your explicit sign-off before we move on to the next one.
                </p>
                <button type="button" onClick={onStartProject} className={`${btnPrimary} mt-6 w-full`}>
                  Start your project <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
