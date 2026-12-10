import React from 'react';
import {
  Briefcase,
  Code2,
  MessageSquare,
  TrendingUp,
  Layers,
  HeartHandshake,
  ShieldCheck,
  LifeBuoy,
  Users,
} from 'lucide-react';
import { AccentDash, body, card, hoverLift, IconCircle, IconLabel, ink, Reveal, Skyline } from '../common/ui';

const differentiators = [
  {
    title: 'Business-First Approach',
    desc: 'We do not push technology for its own sake. Stacks and architectures are chosen strictly based on what delivers optimal ROI for your operational reality.',
    icon: Briefcase,
  },
  {
    title: '100% Custom Development',
    desc: 'Every system is crafted from clean code designed around your workflow rules, rather than squeezing your team into fragile, generic templates.',
    icon: Code2,
  },
  {
    title: 'Transparent Communication',
    desc: 'No technical smoke and mirrors. You receive bi-weekly sprint demos, understandable progress reports, and direct access to your engineering leads.',
    icon: MessageSquare,
  },
  {
    title: 'Scalable Architecture',
    desc: 'We engineer modular components and strictly typed databases that handle initial launch seamlessly while remaining easily extensible for years.',
    icon: TrendingUp,
  },
  {
    title: 'Modern Technology',
    desc: 'Built using reliable, production-tested technologies (React, TypeScript, Node.js, Python, PostgreSQL) that avoid dead-end legacy baggage.',
    icon: Layers,
  },
  {
    title: 'Long-Term Partnership',
    desc: 'Our relationship does not terminate at deployment. We stand behind our code with proactive maintenance, monitoring, and ongoing refinements.',
    icon: HeartHandshake,
  },
];

// Short promises, each backed by a pillar above or the site's own claims.
const promises = [
  { icon: Code2, top: '100% custom', bottom: 'no templates' },
  { icon: ShieldCheck, top: 'Full code & IP', bottom: 'ownership' },
  { icon: Users, top: 'Direct access', bottom: 'to your engineers' },
  { icon: LifeBuoy, top: 'Support', bottom: 'after launch' },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F5FBFF] to-[#F0F9FF] pt-24 lg:pt-28">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-4xl mx-auto">
          <h2 className={`font-display font-extrabold text-[2.1rem] sm:text-5xl lg:text-[3.5rem] leading-[1.05] tracking-[-0.035em] ${ink}`}>
            Why Businesses <span className="text-[#0596D9]">Choose</span> AB TechSol
          </h2>
          <p className={`mt-5 text-[17px] leading-relaxed ${body}`}>
            A technology partner, not a freelance shop: clear process, clean code and support long after launch.
          </p>
        </Reveal>

        <div className="mt-10 mx-auto w-fit grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-5">
          {promises.map((p, i) => (
            <Reveal key={p.top} delay={i * 0.06}>
              <IconLabel icon={p.icon} top={p.top} bottom={p.bottom} />
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentiators.map((diff, index) => (
            <Reveal key={diff.title} delay={index * 0.06} className="h-full">
              <div className={`h-full p-7 ${card} ${hoverLift}`}>
                <div className="flex items-start justify-between gap-4">
                  <IconCircle icon={diff.icon} size="md" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Pillar {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className={`mt-5 font-display font-semibold text-[19px] leading-snug tracking-[-0.01em] ${ink}`}>{diff.title}</h3>
                <AccentDash />
                <p className={`mt-4 text-[15px] leading-relaxed ${body}`}>{diff.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div aria-hidden className="relative -mt-6 h-[170px] sm:h-[240px]">
        <Skyline className="absolute inset-0 w-full h-full text-[#BAE6FD]" fillClassName="fill-[#F0F9FF]" />
      </div>
    </section>
  );
};
