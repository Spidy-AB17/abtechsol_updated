import React, { useState } from 'react';
import { servicesData } from '../../data/servicesData';
import {
  Globe,
  Layout,
  Smartphone,
  Cpu,
  Sparkles,
  Palette,
  Cloud,
  Compass,
  ShieldCheck,
  ArrowRight,
  Check,
  MessageSquare,
} from 'lucide-react';
import { AccentDash, body, BraceTitle, btnOutline, card, Hi, hoverLift, ink, Reveal, Sep } from '../common/ui';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
  onStartProject: (serviceId?: string) => void;
}

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Layout,
  Smartphone,
  Cpu,
  Sparkles,
  Palette,
  Cloud,
  Compass,
  ShieldCheck,
};

const categories = [
  { id: 'all', label: 'All Services' },
  { id: 'Engineering', label: 'Web & Mobile' },
  { id: 'Enterprise', label: 'Custom Software' },
  { id: 'Intelligent Systems', label: 'AI & Data' },
  { id: 'Infrastructure', label: 'Cloud & DevOps' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onStartProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredServices =
    activeCategory === 'all'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory || (activeCategory === 'Engineering' && (s.category === 'Engineering' || s.category === 'Applications' || s.category === 'Mobile')));

  return (
    <section id="services-section" className="py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <BraceTitle
          lead="OUR"
          accent="SERVICES"
          className="mb-0"
          sub={
            <>
              {servicesData.length} services
              <Sep />
              One team — <Hi>built to scale</Hi>
              <Sep />
              India &amp; global
            </>
          }
        />
        <Reveal className="mt-5 mb-10 lg:mb-12 text-center">
          <p className={`max-w-2xl mx-auto text-[17px] leading-relaxed ${body}`}>
            From fast brand websites and web apps to custom enterprise software and practical AI, we build production-grade systems around how your business actually runs.
          </p>

          {/* Interactive Filter Control */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  aria-pressed={active}
                  className={`h-10 px-4 sm:px-5 rounded-full border text-[13px] font-semibold whitespace-nowrap active:scale-[0.97] transition cursor-pointer ${
                    active
                      ? 'bg-[#027DBC] border-[#027DBC] text-white shadow-[0_10px_22px_-12px_rgba(2,125,188,0.8)]'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-[#027DBC]/50 hover:text-[#027DBC]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, i) => {
            const Icon = iconMap[service.iconName] || Globe;
            return (
              <Reveal key={service.id} delay={i * 0.06} className="h-full">
                <article className={`group h-full flex flex-col p-6 sm:p-7 ${card} ${hoverLift}`}>
                  <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#E0F2FE] to-[#F0F9FF] border border-[#BAE6FD]/60 text-[#0596D9] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                    <Icon className="w-7 h-7" />
                  </span>

                  <h3 className={`mt-5 font-display font-semibold text-[19px] leading-snug tracking-[-0.01em] ${ink}`}>{service.title}</h3>
                  <AccentDash />
                  <p className={`mt-4 text-[15px] leading-relaxed ${body}`}>{service.shortDesc}</p>

                  {/* Key highlights */}
                  <ul className={`mt-5 space-y-2.5 text-[14px] leading-snug ${body}`}>
                    {service.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#0596D9] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Actions */}
                  <div className="mt-auto pt-7 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      aria-label={`View details for ${service.title}`}
                      className={btnOutline}
                    >
                      View details <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onStartProject(service.id)}
                      aria-label={`Discuss ${service.title}`}
                      className="inline-flex items-center gap-1.5 h-12 px-2 text-[14px] font-semibold text-slate-600 hover:text-[#027DBC] active:scale-[0.97] transition cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" /> Discuss
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
