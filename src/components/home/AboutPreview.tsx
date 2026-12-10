import React from 'react';
import { motion } from 'motion/react';
import { PageId } from '../../types';
import { ArrowRight, CheckCircle2, Shield, Target, Award } from 'lucide-react';
import { body, btnOutline, btnPrimary, card, hoverLift, DisplayTitle, Eyebrow, IconCircle, IconLabel, ink, Reveal, sectionAlt, spring } from '../common/ui';

interface AboutPreviewProps {
  onNavigate: (page: PageId) => void;
}

const lifecycle = [
  { title: 'Problem Discovery', desc: 'Identify bottlenecks, business objectives and workflow needs.' },
  { title: 'Architectural Blueprint', desc: 'Map schemas, system flow, security guards and design language.' },
  { title: 'Modern Construction', desc: 'Write clean, modular, typed code with continuous integration.' },
  { title: 'Secure Deployment', desc: 'Deploy containerized builds with SSL, CDN and backup routines.' },
  { title: 'Continuous Partnership', desc: 'Support, monitor and scale as your user base expands.' },
];

const values = [
  {
    icon: Target,
    top: 'Business-driven',
    bottom: 'strategy',
    desc: 'Every feature is weighed against real operational value, customer acquisition or time saved.',
  },
  {
    icon: Shield,
    top: 'Transparent',
    bottom: 'engineering',
    desc: 'Direct contact with your developers, full code ownership and no proprietary lock-in.',
  },
];

export const AboutPreview: React.FC<AboutPreviewProps> = ({ onNavigate }) => {
  return (
    <section className={`py-24 lg:py-28 ${sectionAlt}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Story & Philosophy */}
          <Reveal className="lg:col-span-7">
            <Eyebrow words={['Understand', 'Build', 'Support']} />
            <DisplayTitle className="mt-6 text-[2.4rem] sm:text-[3.2rem] lg:text-[3.6rem]" accent="your business.">
              Technology built around
            </DisplayTitle>

            <div className={`mt-7 space-y-4 text-[17px] leading-relaxed ${body}`}>
              <p>
                At AB TechSol, software engineering starts with understanding the business problem, not with code. We don't sell generic templates or push trendy technology that leaves you stranded with technical debt.
              </p>
              <p>
                Our philosophy is simple:{' '}
                <strong className={`${ink} font-semibold`}>
                  we understand your problem, design the right solution, build it with modern technology, deploy it securely, and keep supporting it as you grow.
                </strong>
              </p>
            </div>

            {/* Differentiator Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v) => (
                <div key={v.top} className={`${card} ${hoverLift} p-5`}>
                  <IconLabel icon={v.icon} top={v.top} bottom={v.bottom} />
                  <p className={`mt-3 text-[14px] leading-relaxed ${body}`}>{v.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <button onClick={() => onNavigate('about')} className={btnPrimary}>
                Learn More About Us <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => onNavigate('process')} className={btnOutline}>
                See How We Work
              </button>
            </div>
          </Reveal>

          {/* Right Column: the Problem-to-Growth lifecycle */}
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className={`${card} p-6 sm:p-8`}>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-100 mb-6">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Our engagement flow</span>
                  <h3 className={`mt-1 font-display font-semibold text-[19px] tracking-[-0.01em] ${ink}`}>The Problem-to-Growth Lifecycle</h3>
                </div>
                <IconCircle icon={Award} />
              </div>

              {/* Numbered circles joined by a thin line */}
              <ol className="relative space-y-5">
                <motion.span
                  aria-hidden
                  className="absolute left-5 top-5 bottom-5 w-px -translate-x-1/2 bg-[#BAE6FD] origin-top"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ ...spring, duration: 0.9, delay: 0.2 }}
                />
                {lifecycle.map((item, idx) => (
                  <li key={item.title} className="relative flex items-start gap-4">
                    <span className="shrink-0 w-10 h-10 rounded-full border border-[#0596D9]/35 bg-[#F0F9FF] text-[#027DBC] text-[13px] font-semibold tabular-nums flex items-center justify-center ring-4 ring-white">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="pt-1">
                      <div className={`text-[15px] font-semibold ${ink}`}>{item.title}</div>
                      <div className={`mt-0.5 text-[14px] leading-snug ${body}`}>{item.desc}</div>
                    </div>
                  </li>
                ))}
              </ol>

              <div className={`mt-7 pt-5 border-t border-slate-100 text-[13px] flex items-center gap-2 ${body}`}>
                <CheckCircle2 className="w-4 h-4 text-[#0596D9] shrink-0" />
                <span>Zero guesswork &middot; every milestone is tested and verifiable</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
