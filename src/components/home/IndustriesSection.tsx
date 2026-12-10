import React from 'react';
import { 
  Rocket, 
  Store, 
  GraduationCap, 
  Activity, 
  Sprout, 
  ShoppingBag, 
  UtensilsCrossed, 
  Scale, 
  Factory 
} from 'lucide-react';
import { AccentDash, BraceTitle, Hi, IconCircle, Reveal, Sep, card, hoverLift, ink } from '../common/ui';

export const IndustriesSection: React.FC = () => {
  const industries = [
    {
      title: 'Startups & Early-Stage',
      focus: 'High-speed MVP delivery, seed-stage validation, scalable initial cloud setup.',
      icon: Rocket,
    },
    {
      title: 'Small & Medium Enterprises',
      focus: 'Operational digitization, custom inventory, GST invoicing, replacing spreadsheet chaos.',
      icon: Store,
    },
    {
      title: 'Education & Academies',
      focus: 'Admissions, automated student attendance, online fee collections, academic report cards.',
      icon: GraduationCap,
    },
    {
      title: 'Healthcare & Clinics',
      focus: 'Appointment calendars, electronic health records, patient lab report distribution.',
      icon: Activity,
    },
    {
      title: 'Agriculture & Agritech',
      focus: 'Computer-vision leaf disease alerts, weather telemetry, cooperative FPO management.',
      icon: Sprout,
    },
    {
      title: 'Retail & D2C Brands',
      focus: 'Sub-second headless e-commerce, real-time POS stock sync, frictionless UPI checkouts.',
      icon: ShoppingBag,
    },
    {
      title: 'Hospitality & Dining',
      focus: 'Contactless QR menus, kitchen display systems (KDS), table billing, turnover tracking.',
      icon: UtensilsCrossed,
    },
    {
      title: 'Professional Services',
      focus: 'Client document vaults, time-tracking billing, audit-ready activity trails.',
      icon: Scale,
    },
    {
      title: 'Manufacturing & Fabrication',
      focus: 'Production batch tracking, raw material stock, custom work order generation.',
      icon: Factory,
    },
  ];

  return (
    <section id="industries-section" className="py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BraceTitle
          accent="Industries"
          tail="We Support"
          sub={
            <>
              {industries.length} sectors
              <Sep />
              Shaped around <Hi>your workflows</Hi>
              <Sep />
              Startups to factories
            </>
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industries.map((ind, idx) => (
            <Reveal key={ind.title} delay={idx * 0.05} className="h-full">
              <div className={`h-full p-6 sm:p-7 ${card} ${hoverLift}`}>
                <IconCircle icon={ind.icon} size="md" />
                <h3 className={`mt-5 font-display font-semibold text-[18px] leading-snug ${ink}`}>{ind.title}</h3>
                <AccentDash className="mt-3" />
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed">{ind.focus}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
