import React from 'react';
import { pricingData } from '../../data/pricingData';
import { ArrowRight, Calculator, Check, Code2, FileText, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import {
  AccentDash,
  BraceTitle,
  btnOutline,
  btnPrimary,
  card,
  DisplayTitle,
  DotGrid,
  Eyebrow,
  Hi,
  hoverLift,
  IconLabel,
  ink,
  Reveal,
  Sep,
  Skyline,
  tintPanel,
} from '../common/ui';

interface PricingViewProps {
  onSelectPackage: (packageName: string) => void;
  onOpenEstimator: () => void;
}

const label = 'text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500';

export const PricingView: React.FC<PricingViewProps> = ({ onSelectPackage, onOpenEstimator }) => {
  const scrollToPackages = () => document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="bg-white text-slate-900">
      {/* ---------------------------------------------------------- hero */}
      <section className="relative overflow-hidden pt-28 lg:pt-36 pb-16 lg:pb-20">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(50% 60% at 50% 0%, rgba(5,150,217,0.12), transparent 70%)' }}
        />
        <DotGrid className="[mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_60%)]" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <Eyebrow words={['Scope', 'Quote', 'Build', 'Support']} center />
          </Reveal>
          <Reveal delay={0.05}>
            <DisplayTitle as="h1" accent="honest quotes." className="mt-6 text-[2.9rem] sm:text-[4rem] lg:text-[4.6rem]">
              Clear scopes,
            </DisplayTitle>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              We don't put arbitrary price tags on custom software. Every package comes with itemized deliverables, a milestone schedule and post-launch
              support, and every project gets a written quote after a technical discovery call.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
              <button onClick={onOpenEstimator} className={btnPrimary}>
                <Calculator className="w-4 h-4" /> Estimate my project
              </button>
              <button onClick={scrollToPackages} className={btnOutline}>
                Compare packages
              </button>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto text-left">
              <IconLabel icon={FileText} top="Itemized quote" bottom="after discovery" />
              <IconLabel icon={Code2} top="Full source code" bottom="ownership" />
              <IconLabel icon={ShieldCheck} top="Post-launch" bottom="support included" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- packages */}
      <section id="packages" className="scroll-mt-24 pb-24 lg:pb-28 pt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Our"
            accent="Packages"
            sub={
              <>
                {pricingData.length} packages
                <Sep />
                quote after a <Hi>discovery call</Hi>
                <Sep />
                support included
              </>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
            {pricingData.map((pkg, i) => (
              <Reveal key={pkg.id} delay={i * 0.06} className="h-full">
                <article
                  className={`relative h-full flex flex-col p-6 ${card} ${hoverLift} ${
                    pkg.isPopular ? 'bg-gradient-to-b from-[#F0F9FF] to-white ring-2 ring-[#0596D9]/70' : ''
                  }`}
                >
                  {pkg.isPopular && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#027DBC] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_10px_24px_-12px_rgba(2,125,188,0.9)]">
                      <Sparkles className="w-3.5 h-3.5" /> Most popular
                    </span>
                  )}

                  <h3 className={`font-display font-semibold text-xl ${ink}`}>{pkg.name}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{pkg.description}</p>

                  <div className="mt-5">
                    <span className={label}>Typical timeline</span>
                    <p className="mt-1 font-display font-semibold text-2xl leading-tight tracking-[-0.02em] text-[#0596D9]">{pkg.estimatedTimeline}</p>
                    <p className="mt-1 text-[13px] text-slate-500">Itemized quote after discovery</p>
                  </div>
                  <AccentDash className="mt-5" />

                  <div className="mt-5 rounded-2xl bg-[#F5FBFF] border border-[#E0F2FE] p-3.5">
                    <span className={label}>Best suited for</span>
                    <p className="mt-1 text-[13px] text-slate-700 leading-relaxed">{pkg.targetAudience}</p>
                  </div>

                  <ul className="mt-5 space-y-2 text-[13px] text-slate-700">
                    <li className="flex items-start gap-2">
                      <RotateCcw className="w-4 h-4 text-[#0596D9] shrink-0 mt-px" /> {pkg.revisions}
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-[#0596D9] shrink-0 mt-px" /> {pkg.supportPeriod}
                    </li>
                  </ul>

                  <div className="mt-5 pt-5 border-t border-slate-100">
                    <span className={label}>What's included</span>
                    <ul className="mt-3 space-y-2.5 text-[13px] text-slate-700 leading-snug">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span className="w-5 h-5 shrink-0 rounded-full bg-[#E0F2FE] text-[#027DBC] flex items-center justify-center">
                            <Check className="w-3 h-3" strokeWidth={3} />
                          </span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-7">
                    <button onClick={() => onSelectPackage(pkg.name)} className={`${pkg.isPopular ? btnPrimary : btnOutline} w-full`}>
                      Request a quote <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- estimator */}
      <section className="pb-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className={`relative overflow-hidden ${tintPanel} px-6 pt-12 pb-40 sm:px-12 sm:pt-14 sm:pb-48 text-center`}>
              <Skyline className="absolute inset-x-0 bottom-px w-full h-36 sm:h-44 text-[#BAE6FD]" fillClassName="fill-white" />
              <div className="relative max-w-2xl mx-auto">
                <p className={label}>Project estimator</p>
                <h2 className={`mt-3 font-display font-semibold text-[1.9rem] sm:text-[2.6rem] tracking-[-0.04em] leading-[1.05] ${ink}`}>
                  Need a rough scope <span className="text-[#0596D9]">right now?</span>
                </h2>
                <p className="mt-4 text-slate-600 leading-relaxed">
                  Our 7-step estimator walks you through features, timeline and priorities, and gives you a ballpark in under 2 minutes.
                </p>
                <button onClick={onOpenEstimator} className={`${btnPrimary} mt-8`}>
                  <Calculator className="w-4 h-4" /> Launch the estimator
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
