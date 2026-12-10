import React from 'react';
import { Home } from 'lucide-react';
import { btnPrimary, DisplayTitle, DotGrid, Eyebrow, Reveal, Skyline } from '../common/ui';

interface NotFoundViewProps {
  onGoHome: () => void;
}

export const NotFoundView: React.FC<NotFoundViewProps> = ({ onGoHome }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F7FCFF] to-[#EAF6FD] text-slate-900 min-h-[80vh] flex flex-col">
      <DotGrid className="[mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_60%)]" />
      <div className="relative z-10 flex-1 max-w-2xl mx-auto px-4 sm:px-6 pt-28 lg:pt-36 text-center">
        <Reveal>
          <Eyebrow words={['Error 404', 'Page not found']} center />
        </Reveal>
        <Reveal delay={0.05}>
          <DisplayTitle as="h1" accent="wrong turn." className="mt-6 text-[2.6rem] sm:text-[3.6rem] lg:text-[4.2rem]">
            This page took
            <br />a
          </DisplayTitle>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 leading-relaxed">
            The link may be old, or the page has moved. Head back home and we&apos;ll get you to the right place.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <button type="button" onClick={onGoHome} className={`${btnPrimary} mt-9`}>
            <Home className="w-4 h-4" /> Back to home
          </button>
        </Reveal>
      </div>
      <div aria-hidden className="relative mt-12 h-[200px] sm:h-[260px]">
        <div className="absolute left-1/2 bottom-8 -translate-x-1/2 w-[640px] h-[320px] rounded-full bg-[radial-gradient(closest-side,rgba(14,165,233,0.22),transparent)]" />
        <Skyline className="absolute inset-x-0 bottom-0 w-full h-full text-[#7DD3FC]" fillClassName="fill-[#F2FAFF]" />
      </div>
    </section>
  );
};
