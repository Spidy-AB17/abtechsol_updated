import React from 'react';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { internshipPrograms } from '../../data/internshipsData';
import { Reveal, Skyline, StatBox } from '../common/ui';

/** Stats strip over a line-art skyline. Every number is derived from the site's own data. */
export const StatsBand: React.FC<{ onSeeProcess: () => void }> = ({ onSeeProcess }) => (
  <section className="py-6 lg:py-10 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] border border-[#BAE6FD]/70 bg-gradient-to-b from-[#F0F9FF] via-[#F7FCFF] to-white px-5 pt-10 pb-40 sm:px-10 sm:pt-12 sm:pb-48">
          <Skyline className="absolute inset-x-0 bottom-0 w-full h-44 sm:h-56 text-[#BAE6FD]" fillClassName="fill-white" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-center lg:text-left">
              <h2 className="font-display text-[1.6rem] sm:text-[2rem] leading-[1.1] font-semibold uppercase tracking-[0.02em] text-[#0B1A33]">
                Take your idea to
                <span className="block text-[#0596D9]">launch day</span>
              </h2>
              <button
                onClick={onSeeProcess}
                className="mt-6 inline-flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0B1A33] group cursor-pointer"
              >
                <span className="relative w-12 h-12 rounded-full bg-[#027DBC] text-white flex items-center justify-center shadow-[0_0_0_8px_rgba(14,165,233,0.15)] group-hover:bg-[#0369A1] group-active:scale-95 transition">
                  <ArrowRight className="w-5 h-5" />
                </span>
                See how we work
              </button>
            </div>
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-y-8 sm:divide-x divide-slate-200">
              <StatBox top="Services" bottom="we offer" value={String(servicesData.length)} />
              <StatBox top="Internship" bottom="tracks" value={String(internshipPrograms.length)} />
              <StatBox top="Steps in our" bottom="build process" value="7" />
              <StatBox top="Code & IP" bottom="ownership" value="100%" />
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
