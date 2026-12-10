import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { solutionsData } from '../../data/solutionsData';
import {
  Briefcase,
  GraduationCap,
  Activity,
  Sprout,
  ShoppingBag,
  UtensilsCrossed,
  Rocket,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
} from 'lucide-react';
import { body, BraceTitle, btnPrimary, card, Hi, ink, Reveal, sectionAlt, Sep, spring } from '../common/ui';

interface SolutionsSectionProps {
  onStartProject: (solutionTitle?: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  'business-management': Briefcase,
  'education-institutions': GraduationCap,
  'healthcare-clinics': Activity,
  'smart-agriculture': Sprout,
  'retail-ecommerce': ShoppingBag,
  'hospitality-dining': UtensilsCrossed,
  'startups-mvp': Rocket,
};

const label = 'text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500';

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({ onStartProject }) => {
  const [selectedSolutionId, setSelectedSolutionId] = useState<string>(solutionsData[0].id);

  const currentSolution =
    solutionsData.find((s) => s.id === selectedSolutionId) || solutionsData[0];
  const CurrentIcon = iconMap[currentSolution.id] || Briefcase;

  return (
    <section id="solutions-section" className={`py-24 lg:py-28 ${sectionAlt}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <BraceTitle
          lead="INDUSTRY"
          accent="SOLUTIONS"
          className="mb-0"
          sub={
            <>
              {solutionsData.length} industries
              <Sep />
              One partner — <Hi>built around your workflow</Hi>
              <Sep />
              Custom, not templates
            </>
          }
        />
        <Reveal className="mt-5 mb-8 text-center">
          <p className={`max-w-2xl mx-auto text-[17px] leading-relaxed ${body}`}>
            We don't assemble generic tools. We engineer systems around the specific bottlenecks of your industry.
          </p>
        </Reveal>

        {/* Industry pills: scroll sideways on small screens, wrap on desktop */}
        <Reveal className="mb-8">
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div className="flex w-max lg:w-auto mx-auto lg:flex-wrap lg:justify-center gap-2 py-1">
              {solutionsData.map((item) => {
                const Icon = iconMap[item.id] || Briefcase;
                const isSelected = item.id === selectedSolutionId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedSolutionId(item.id)}
                    aria-pressed={isSelected}
                    className={`shrink-0 inline-flex items-center gap-2 h-11 px-4 rounded-full border text-[13px] font-semibold whitespace-nowrap active:scale-[0.97] transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#027DBC] border-[#027DBC] text-white shadow-[0_10px_22px_-12px_rgba(2,125,188,0.8)]'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-[#027DBC]/50 hover:text-[#027DBC]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-[#0596D9]'}`} />
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Selected Solution Deep-Dive Card */}
        <Reveal>
          <div className={`${card} p-6 sm:p-10 overflow-hidden`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentSolution.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ ...spring, duration: 0.35 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10"
              >
                {/* Left Info: Industry & Problem / Solution Narrative */}
                <div className="lg:col-span-7 min-w-0">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <span className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF] border border-[#BAE6FD]/60 text-[#0596D9] flex items-center justify-center">
                      <CurrentIcon className="w-7 h-7" />
                    </span>
                    <div className="min-w-0">
                      <span className={`block ${label}`}>{currentSolution.industry}</span>
                      <h3 className={`mt-1 font-display font-semibold text-[1.5rem] sm:text-[1.75rem] leading-tight tracking-[-0.02em] ${ink}`}>
                        {currentSolution.title}
                      </h3>
                    </div>
                  </div>

                  <p className={`mt-6 text-[16px] leading-relaxed ${body}`}>{currentSolution.summary}</p>

                  {/* Problem vs Solution */}
                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80">
                      <div className={`flex items-center gap-2 ${label}`}>
                        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0" />
                        <span>The challenge</span>
                      </div>
                      <p className={`mt-2.5 text-[14px] leading-relaxed ${body}`}>{currentSolution.problem}</p>
                    </div>
                    <div className="p-5 rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD]/70">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#027DBC]">
                        <Lightbulb className="w-4 h-4 text-[#0596D9] shrink-0" />
                        <span>Our solution</span>
                      </div>
                      <p className={`mt-2.5 text-[14px] leading-relaxed ${body}`}>{currentSolution.solution}</p>
                    </div>
                  </div>

                  {/* Core Features */}
                  <h4 className={`mt-7 ${label}`}>Solution capabilities</h4>
                  <ul className={`mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[14px] leading-snug ${body}`}>
                    {currentSolution.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] mt-[7px] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Outcomes, tech and call to action */}
                <div className="lg:col-span-5 min-w-0 flex flex-col rounded-[20px] bg-[#F5FBFF] border border-[#E0F2FE] p-6">
                  <span className={label}>Direct business outcomes</span>
                  <ul className="mt-4 space-y-3">
                    {currentSolution.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2.5 text-[14px] text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#0596D9] shrink-0 mt-0.5" />
                        <span className="leading-snug">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-[#E0F2FE]">
                    <span className={`block mb-3 ${label}`}>Recommended tech</span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentSolution.recommendedTech.map((tech) => (
                        <span key={tech} className="rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 bg-white text-slate-600">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-7">
                    <button
                      type="button"
                      onClick={() => onStartProject(currentSolution.title)}
                      className={`w-full ${btnPrimary}`}
                    >
                      Discuss this solution <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
