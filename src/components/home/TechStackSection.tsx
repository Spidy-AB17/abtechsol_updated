import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Brain, Cloud, Database, LucideIcon, Monitor, PenTool, Server } from 'lucide-react';
import { technologiesData } from '../../data/technologiesData';
import { TechItem } from '../../types';
import { IconCircle, Reveal, card, hoverLift, ink, sectionAlt, spring } from '../common/ui';

const categories: { id: 'all' | TechItem['category']; label: string; icon?: LucideIcon }[] = [
  { id: 'all', label: 'All Technologies' },
  { id: 'frontend', label: 'Frontend', icon: Monitor },
  { id: 'backend', label: 'Backend', icon: Server },
  { id: 'database', label: 'Databases', icon: Database },
  { id: 'ai-ml', label: 'AI & ML', icon: Brain },
  { id: 'cloud', label: 'Cloud & DevOps', icon: Cloud },
  { id: 'tools', label: 'Tools & Design', icon: PenTool },
];
const categoryOf = (id: TechItem['category']) => categories.find((c) => c.id === id)!;

const half = Math.ceil(technologiesData.length / 2);
const rows = [technologiesData.slice(0, half), technologiesData.slice(half)];

const Chip: React.FC<{ name: string; hidden?: boolean }> = ({ name, hidden }) => (
  <li
    aria-hidden={hidden || undefined}
    className={`inline-flex items-center gap-2 h-11 px-5 rounded-full bg-white border border-slate-200/80 text-[15px] font-semibold whitespace-nowrap shadow-[0_6px_16px_-10px_rgba(11,26,51,0.25)] ${ink}`}
  >
    <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9]" />
    {name}
  </li>
);

/** Two-row tech marquee (rows run in opposite directions, pause on hover). Static wrapped list under reduced motion. */
const TechMarquee: React.FC = () => {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <ul className="flex flex-wrap justify-center gap-3" aria-label="Technologies we use">
        {technologiesData.map((t) => (
          <Chip key={t.name} name={t.name} />
        ))}
      </ul>
    );
  }

  return (
    <div className="group relative overflow-hidden space-y-4 py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <style>{'@keyframes tech-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}'}</style>
      {rows.map((row, r) => (
        // The row is rendered twice so translating by -50% loops seamlessly; pr-3 matches gap-3 to keep the period exact.
        <ul
          key={r}
          aria-label={r === 0 ? 'Technologies we use' : undefined}
          className={`flex w-max gap-3 pr-3 animate-[tech-marquee_48s_linear_infinite] group-hover:[animation-play-state:paused] ${
            r === 1 ? '[animation-direction:reverse]' : ''
          }`}
        >
          {[0, 1].map((copy) => row.map((t) => <Chip key={`${copy}-${t.name}`} name={t.name} hidden={copy === 1} />))}
        </ul>
      ))}
    </div>
  );
};

interface TechStackSectionProps {
  /** Home page: heading and marquee only. Default false shows the marquee plus the filterable grid. */
  compact?: boolean;
}

export const TechStackSection: React.FC<TechStackSectionProps> = ({ compact = false }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filtered =
    selectedCategory === 'all' ? technologiesData : technologiesData.filter((t) => t.category === selectedCategory);

  return (
    <section id="technologies-section" className={`py-24 lg:py-28 ${sectionAlt}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <h2 className={`font-display font-bold text-[2rem] sm:text-[2.6rem] tracking-[-0.035em] leading-tight ${ink}`}>
            Our <span className="text-[#0596D9]">Tech Stack</span>
          </h2>
          <p className="mt-3 text-[15px] sm:text-base text-slate-600 leading-relaxed">
            {technologiesData.length} proven tools across {categories.length - 1} disciplines, chosen for speed and long-term upkeep.
          </p>
        </Reveal>

        <Reveal>
          <TechMarquee />
        </Reveal>

        {!compact && (
          <div className="mt-16">
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Browse by discipline</p>
            <div className="mt-4 mb-8 flex flex-wrap justify-center gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    aria-pressed={active}
                    className={`h-10 px-4 rounded-full border text-[13px] font-semibold whitespace-nowrap active:scale-[0.97] transition cursor-pointer ${
                      active
                        ? 'bg-[#027DBC] border-[#027DBC] text-white shadow-[0_10px_22px_-12px_rgba(2,125,188,0.8)]'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-[#0596D9] hover:text-[#027DBC]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={spring}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
            >
              {filtered.map((item) => {
                const cat = categoryOf(item.category);
                return (
                  <div key={item.name} className={`${card} ${hoverLift} p-5 flex items-start gap-4`}>
                    {cat.icon && <IconCircle icon={cat.icon} />}
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">{cat.label}</p>
                      <h3 className={`mt-1 font-display font-semibold text-[17px] ${ink}`}>{item.name}</h3>
                      <p className="mt-1 text-[13px] text-slate-600 leading-snug">{item.role}</p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
};
