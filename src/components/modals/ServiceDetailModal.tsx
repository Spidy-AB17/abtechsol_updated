import React from 'react';
import { ServiceItem } from '../../types';
import { ArrowRight, Check, CheckCircle2, AlertCircle, Lightbulb, Plus } from 'lucide-react';
import { AccentDash, btnOutline, btnPrimary, ink } from '../common/ui';
import { ModalSheet, sheetLabel } from './ModalSheet';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onStartProject: (serviceId: string) => void;
}

const chip = 'rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 text-slate-600 bg-white';

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose, onStartProject }) => (
  <ModalSheet
    open={!!service}
    onClose={onClose}
    labelledBy="service-modal-title"
    closeLabel="Close service details"
    width="max-w-4xl"
    header={service && <p className={`pt-3 ${sheetLabel}`}>Service · {service.category}</p>}
    footer={
      service && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="hidden sm:block text-[13px] text-slate-600">
            Questions about {service.title}? Talk directly with our lead engineer.
          </p>
          <div className="flex gap-3">
            <div className="hidden sm:block">
              <button type="button" onClick={onClose} className={btnOutline}>
                Close
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject(service.id);
              }}
              className={`${btnPrimary} w-full sm:w-auto`}
            >
              Discuss requirements <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )
    }
  >
    {service && (
      <div className="space-y-9">
        <div>
          <h2 id="service-modal-title" className={`font-display font-semibold text-[1.75rem] sm:text-[2.2rem] leading-[1.1] tracking-[-0.035em] ${ink}`}>
            {service.title}
          </h2>
          <p className="mt-2 text-[15px] sm:text-base font-medium text-[#027DBC]">{service.tagline}</p>
          <AccentDash />
          <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">{service.shortDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-[20px] bg-slate-50 border border-slate-200">
            <p className={`flex items-center gap-2 ${sheetLabel}`}>
              <AlertCircle className="w-4 h-4 shrink-0 text-slate-500" /> The business problem
            </p>
            <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">{service.problem}</p>
          </div>
          <div className="p-5 rounded-[20px] bg-[#F0F9FF] border border-[#BAE6FD]">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#027DBC]">
              <Lightbulb className="w-4 h-4 shrink-0 text-[#0596D9]" /> How we solve it
            </p>
            <p className="mt-2.5 text-sm text-slate-700 leading-relaxed">{service.solution}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <h3 className={`${sheetLabel} mb-3`}>Key technical features</h3>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {service.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0596D9] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="space-y-8">
            <section>
              <h3 className={`${sheetLabel} mb-3`}>Technology stack</h3>
              <div className="flex flex-wrap gap-1.5">
                {service.techStack.map((tech) => (
                  <span key={tech} className={chip}>
                    {tech}
                  </span>
                ))}
              </div>
            </section>
            <section>
              <h3 className={`${sheetLabel} mb-3`}>Business benefits</h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {service.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0596D9] shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <section className="p-5 sm:p-6 rounded-[20px] bg-[#F5FBFF] border border-[#E0F2FE]">
          <h3 className={`${sheetLabel} mb-3`}>Typical use cases</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-700">
            {service.useCases.map((uc) => (
              <li key={uc} className="flex items-start gap-2.5">
                <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] shrink-0 mt-2" />
                <span>{uc}</span>
              </li>
            ))}
          </ul>
        </section>

        {service.faqs && service.faqs.length > 0 && (
          <section>
            <h3 className={`${sheetLabel} mb-3`}>Service FAQs</h3>
            <div className="space-y-2.5">
              {service.faqs.map((faq) => (
                <details key={faq.q} className="group rounded-[20px] bg-white border border-slate-200 open:border-[#BAE6FD] open:bg-[#F5FBFF] transition-colors">
                  <summary className={`flex items-center justify-between gap-4 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-sm font-semibold ${ink}`}>
                    {faq.q}
                    <span className="shrink-0 w-8 h-8 rounded-full border border-[#0596D9]/40 text-[#027DBC] flex items-center justify-center transition-transform duration-200 group-open:rotate-45">
                      <Plus className="w-4 h-4" />
                    </span>
                  </summary>
                  <p className="px-4 pb-4 -mt-1 text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>
    )}
  </ModalSheet>
);
