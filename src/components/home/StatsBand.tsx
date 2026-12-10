import React, { useRef } from 'react';
import { useReducedMotion, useScroll } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { internshipPrograms } from '../../data/internshipsData';
import { Reveal, StatBox } from '../common/ui';
import { LaunchScene } from './LaunchScene';

// Every number is derived from the site's own data (or is a fixed fact of how we work).
const stats = [
  { top: 'Services', bottom: 'we offer', value: String(servicesData.length) },
  { top: 'Internship', bottom: 'tracks', value: String(internshipPrograms.length) },
  { top: 'Steps in our', bottom: 'build process', value: '7' },
  { top: 'Code & IP', bottom: 'ownership', value: '100%' },
];

/** Full-bleed sunrise panorama right after the hero: headline, stats and a link to the process, over an illustrated city. */
export const StatsBand: React.FC<{ onSeeProcess: () => void }> = ({ onSeeProcess }) => {
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  return (
    <section
      ref={ref}
      aria-labelledby="launch-day-title"
      className="relative isolate w-full max-w-[1536px] mx-auto overflow-hidden bg-[#E0F2FE] min-h-[560px] lg:aspect-[2.7] lg:min-h-[420px]"
    >
      {/* Below lg the scene is wider than the section and pinned 100px past its right edge, so phones frame the sun and the group
          and every width up to 1023px stays covered; desktop shows the whole panorama. */}
      <LaunchScene
        progress={scrollYProgress}
        reduce={reduce}
        className="pointer-events-none absolute bottom-0 -right-[100px] h-full w-[992px] max-w-none sm:w-[1280px] lg:right-0 lg:w-full"
      />
      {/* Light wash so the copy reads over the sky (navy text stays above 9:1) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,252,255,0.98)_0%,rgba(248,252,255,0.96)_48%,rgba(248,252,255,0)_78%)] lg:bg-[radial-gradient(72%_110%_at_0%_50%,rgba(248,252,255,0.9)_0%,rgba(248,252,255,0.82)_52%,rgba(248,252,255,0)_82%)]"
      />

      <div className="relative isolate flex flex-col justify-center px-5 pt-14 pb-[230px] sm:px-10 sm:pb-[290px] lg:absolute lg:inset-y-0 lg:left-0 lg:w-[56%] lg:py-10 lg:pl-[clamp(2.5rem,5.5vw,6rem)] lg:pr-0">
        <Reveal className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h2 id="launch-day-title" className="font-display uppercase text-[#0B1A33]">
            <span className="block text-[1rem] sm:text-[1.3rem] lg:text-[clamp(1.1rem,1.6vw,1.6rem)] font-medium tracking-[0.14em] leading-tight">
              Take your idea to
            </span>
            <span className="block mt-1 text-[2.9rem] sm:text-[4.25rem] lg:text-[clamp(3.6rem,6vw,5.75rem)] font-bold leading-[0.95] tracking-[-0.045em]">
              Launch{' '}
              <span className="relative text-[#0596D9]">
                {/* Glow under the sky-blue word keeps it above 3:1 wherever the scene shows through (sits beneath all copy: -z-10 in the isolated copy block) */}
                <span aria-hidden className="absolute -inset-x-[60%] -inset-y-[50%] -z-10 bg-[radial-gradient(closest-side,rgba(248,252,255,0.97)_58%,rgba(248,252,255,0)_100%)]" />
                day
              </span>
            </span>
          </h2>

          <div className="mt-7 lg:mt-8 grid w-full max-w-[420px] grid-cols-2 gap-y-6 sm:w-auto sm:max-w-none sm:grid-cols-[repeat(4,auto)] lg:-ml-5">
            {stats.map((s, i) => (
              <div key={s.top} className={`border-[#0B1A33]/15 ${i % 2 === 0 ? 'border-r' : ''} ${i < 3 ? 'sm:border-r' : 'sm:border-r-0'}`}>
                <StatBox {...s} />
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={onSeeProcess}
            className="group mt-8 inline-flex items-center gap-4 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0596D9]"
          >
            <span className="relative w-[60px] h-[60px] shrink-0">
              <span aria-hidden className="absolute inset-0 rounded-full bg-[#0EA5E9]/40 motion-safe:animate-ping [animation-duration:2.4s]" />
              <span className="absolute inset-0 grid place-items-center rounded-full bg-[#027DBC] text-white shadow-[0_14px_30px_-12px_rgba(2,125,188,0.85)] ring-[6px] ring-white/60 transition group-hover:bg-[#0369A1] group-active:scale-[0.97]">
                <ArrowRight aria-hidden className="w-6 h-6 transition-transform group-hover:translate-x-0.5" />
              </span>
            </span>
            <span className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#0B1A33]">See how we work</span>
          </button>
        </Reveal>
      </div>
    </section>
  );
};
