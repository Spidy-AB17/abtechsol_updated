import React from 'react';
import { ArrowRight } from 'lucide-react';
import { internshipPrograms } from '../../data/internshipsData';
import { programIcons } from '../views/InternshipsView';

export const InternshipsTeaser: React.FC<{ onExplore: () => void }> = ({ onExplore }) => (
  <section className="py-20 lg:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#EEF5FF] via-[#F7FAFF] to-[#EAF7FB] dark:from-[#0B1B2B] dark:via-[#0B1B2B] dark:to-[#07121F] border border-[#0A84FF]/10 dark:border-slate-800 p-8 sm:p-12 lg:p-14">
        <div
          aria-hidden
          className="absolute inset-0 opacity-70 dark:opacity-20 [mask-image:radial-gradient(ellipse_at_top_right,black_10%,transparent_60%)]"
          style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(11,26,51,0.14) 1px, transparent 0)', backgroundSize: '22px 22px' }}
        />
        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="flex flex-wrap items-center gap-x-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[#0B1A33] dark:text-slate-300">
              New <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0A84FF]" /> Internship Lab
            </p>
            <h2 className="mt-5 font-display font-light text-4xl sm:text-5xl lg:text-[3.4rem] tracking-[-0.055em] leading-[1] text-[#0B1A33] dark:text-white">
              Learn from the team
              <br />
              that <span className="font-semibold text-[#0A84FF]">builds it.</span>
            </h2>
            <p className="mt-5 text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
              Mentor-led internships where you build real projects with our engineers, and finish with a deployed capstone and a certificate.
            </p>
            <button
              onClick={onExplore}
              className="mt-8 h-12 px-7 rounded-full bg-[#0070E0] hover:bg-[#005FC0] text-white font-semibold shadow-[0_14px_30px_-12px_rgba(0,112,224,0.75)] active:scale-[0.97] transition inline-flex items-center gap-2 cursor-pointer"
            >
              Explore internships <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {internshipPrograms.map((p) => {
              const Icon = programIcons[p.id];
              return (
                <button
                  key={p.id}
                  onClick={onExplore}
                  className="group text-left rounded-[22px] p-5 bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 shadow-[0_10px_30px_-18px_rgba(11,26,51,0.25)] hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-22px_rgba(11,26,51,0.35)] transition-[transform,box-shadow] duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <span className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: `linear-gradient(140deg, ${p.accent}2e, ${p.accent}0f)`, color: p.accent }}>
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="mt-4 block w-6 h-[3px] rounded-full" style={{ backgroundColor: p.accent }} />
                  <div className="mt-3 font-display font-semibold leading-tight text-[#0B1A33] dark:text-white">{p.shortName}</div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {p.durationWeeks} weeks · {p.modes.join(' / ')}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
);
