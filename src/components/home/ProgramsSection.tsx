import React from 'react';
import { ArrowRight, CalendarDays, Gauge, MonitorSmartphone } from 'lucide-react';
import { internshipPrograms } from '../../data/internshipsData';
import { InternshipProgramId } from '../../types';
import { programIcons } from '../views/InternshipsView';
import { AccentDash, Carousel, Hi, LinedTitle, Reveal, Sep } from '../common/ui';

/** Home-page internship programs: Dhee-style lined title and a card carousel. */
export const ProgramsSection: React.FC<{ onExplore: (id: InternshipProgramId) => void }> = ({ onExplore }) => (
  <section id="programs" className="scroll-mt-24 py-20 lg:py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <LinedTitle
        accent="PRO"
        rest="GRAMS"
        sub={
          <>
            {internshipPrograms.length} internship tracks
            <Sep />
            Mentor-led — <Hi>build real projects</Hi>
            <Sep />
            Online · Offline · Hybrid
          </>
        }
      />
      <Reveal>
        <Carousel label="Internship programs">
          {internshipPrograms.map((p) => {
            const Icon = programIcons[p.id];
            return (
              <article
                key={p.id}
                className="h-full flex flex-col rounded-[22px] bg-white border border-slate-200/80 p-6 shadow-[0_10px_30px_-18px_rgba(11,26,51,0.22)] hover:shadow-[0_30px_60px_-28px_rgba(11,26,51,0.35)] hover:-translate-y-3 transition-[translate,box-shadow] duration-500"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center"
                    style={{ background: `linear-gradient(140deg, ${p.accent}33, ${p.accent}10)`, color: p.accent }}
                  >
                    <Icon className="w-8 h-8" />
                  </span>
                  <h3 className="pt-1 font-display font-bold text-[19px] leading-snug tracking-[-0.01em] text-[#0B1A33]">{p.name}</h3>
                </div>
                <AccentDash color="#0EA5E9" className="mt-5" />
                <ul className="mt-4 space-y-2.5 text-[15px] text-slate-600">
                  <li className="flex items-center gap-2.5">
                    <CalendarDays className="w-4 h-4 text-[#0596D9] shrink-0" />
                    {p.durationWeeks} Weeks
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Gauge className="w-4 h-4 text-[#0596D9] shrink-0" />
                    {p.level.split(' · ')[0]}
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MonitorSmartphone className="w-4 h-4 text-[#0596D9] shrink-0" />
                    {p.modes.join(' / ')}
                  </li>
                </ul>
                <div className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => onExplore(p.id)}
                    aria-label={`Explore ${p.name}`}
                    className="w-full h-12 rounded-xl border border-[#0596D9] text-[#027DBC] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#F0F9FF] active:scale-[0.98] transition cursor-pointer"
                  >
                    Explore <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </Carousel>
      </Reveal>
    </div>
  </section>
);
