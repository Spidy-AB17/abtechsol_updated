import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2, ShieldCheck, ExternalLink, LucideIcon } from 'lucide-react';
import { EnquirySubmission } from '../../types';
import { btnOutline, card, DisplayTitle, DotGrid, Eyebrow, IconCircle, ink, Reveal } from '../common/ui';
import { inputClass, SubmitButton } from '../common/Form';

interface ContactViewProps {
  initialService?: string;
  onEnquirySubmitted: (enquiry: EnquirySubmission) => void;
}

const WHATSAPP_URL = "https://wa.me/918861375377?text=Hello%20AB%20TechSol,%20I'd%20like%20to%20discuss%20a%20project.";

const channels: { icon: LucideIcon; label: string; value: string; note: string; href?: string; external?: boolean }[] = [
  { icon: Phone, label: 'Mobile & call', value: '+91 8861375377', note: 'Mon – Sat, 9:00 AM – 7:00 PM IST', href: 'tel:+918861375377' },
  { icon: Mail, label: 'Business email', value: 'abtechsol660@gmail.com', note: 'Direct inquiries & RFPs', href: 'mailto:abtechsol660@gmail.com' },
  { icon: MessageSquare, label: 'WhatsApp chat', value: '+91 8861375377', note: 'Quick replies for project discussions', href: WHATSAPP_URL, external: true },
  { icon: MapPin, label: 'Location', value: 'Hassan, Karnataka, India', note: 'Remote-first across India & global' },
];

const nextSteps = [
  { title: 'Engineering reads your brief', text: 'Every enquiry is triaged directly by our engineering leadership, not a sales queue.' },
  { title: 'We check feasibility', text: 'We review your specifications and confirm what is realistic for your timeline.' },
  { title: 'Discovery call', text: 'We schedule an initial discovery session within one business day.' },
];

const labelCls = 'block text-[13px] font-semibold text-slate-700 mb-1.5';
const errCls = 'mt-1.5 block text-xs text-rose-600';

export const ContactView: React.FC<ContactViewProps> = ({
  initialService,
  onEnquirySubmitted,
}) => {
  // Form State
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('India');
  const [serviceRequired, setServiceRequired] = useState(
    initialService || 'Website Development'
  );
  const [projectType, setProjectType] = useState('New Project from Scratch');
  const [estimatedBudget, setEstimatedBudget] = useState('Flexible / To Be Decided');
  const [timeline, setTimeline] = useState('Within 1 to 2 Months');
  const [description, setDescription] = useState('');
  const [heardFrom, setHeardFrom] = useState('Direct Search / Google');

  // Validation & Submission States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submittedId, setSubmittedId] = useState('');

  const servicesList = [
    'Website Development',
    'Web Application Development',
    'Mobile Application Development',
    'Custom Software & ERP',
    'AI & Machine Learning',
    'UI/UX Design & Prototyping',
    'Cloud & Deployment Solutions',
    'IT Consulting & Architecture Audit',
    'Maintenance & Support Retainer',
    'Other / Custom Requirement',
  ];

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (minimum 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      errs.email = 'Please provide a valid business email address.';
    }

    if (!phone.trim() || phone.trim().replace(/\D/g, '').length < 8) {
      errs.phone = 'Please provide a valid contact number (minimum 8 digits).';
    }

    if (!description.trim() || description.trim().length < 15) {
      errs.description = 'Please describe your project requirements in at least 15 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);

    // Simulate reliable API submission with sanitize
    setTimeout(() => {
      const newId = `ENQ-${Date.now().toString().slice(-6)}`;
      const submission: EnquirySubmission = {
        id: newId,
        fullName: fullName.trim(),
        companyName: companyName.trim() || undefined,
        email: email.trim(),
        phone: phone.trim(),
        country,
        serviceRequired,
        projectType,
        estimatedBudget,
        timeline,
        description: description.trim(),
        heardFrom,
        timestamp: new Date().toISOString(),
        status: 'New',
      };

      onEnquirySubmitted(submission);
      setSubmittedId(newId);
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 800);
  };

  const handleReset = () => {
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
    setDescription('');
    setSubmitSuccess(false);
    setErrors({});
  };

  const err = (key: string) =>
    errors[key] ? (
      <span id={`contact-${key}-error`} className={errCls}>
        {errors[key]}
      </span>
    ) : null;
  const errProps = (key: string) => ({
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `contact-${key}-error` : undefined,
  });

  return (
    <div className="bg-white text-slate-900">
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 lg:pt-36 pb-12 lg:pb-16">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 88% 18%, rgba(5,150,217,0.12), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(14,165,233,0.08), transparent 70%)' }}
        />
        <DotGrid />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow words={['Talk', 'Plan', 'Build']} />
            </Reveal>
            <Reveal delay={0.05}>
              <DisplayTitle as="h1" accent="great." className="mt-6 text-[2.6rem] sm:text-[3.6rem] lg:text-[4.2rem]">
                Let&apos;s build something
              </DisplayTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Tell us about your business goals, target timelines, and technology expectations. You will hear back directly from an engineering lead within 24
                business hours.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left column: contact channels and what happens next */}
          <div className="lg:col-span-5 space-y-12">
            <Reveal>
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Reach us directly</h2>
              <ul className="mt-5 space-y-5">
                {channels.map(({ icon, label, value, note, href, external }) => {
                  const text = (
                    <span className="min-w-0 text-[13px] leading-tight">
                      <span className="block text-slate-700">{label}</span>
                      <span className="mt-0.5 flex items-center gap-1 font-semibold text-[15px] text-[#027DBC] break-all">
                        {value}
                        {external && <ExternalLink aria-hidden className="w-3.5 h-3.5 shrink-0" />}
                      </span>
                      <span className="mt-1 block text-[12px] text-slate-500">{note}</span>
                    </span>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="group flex items-center gap-4 rounded-2xl -m-2 p-2 hover:bg-[#F5FBFF] transition-colors"
                        >
                          <IconCircle icon={icon} size="md" />
                          {text}
                        </a>
                      ) : (
                        <div className="flex items-center gap-4">
                          <IconCircle icon={icon} size="md" />
                          {text}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-[28px] bg-gradient-to-br from-[#EAF6FD] via-[#F5FBFF] to-[#EAF7FB] border border-[#0596D9]/10 p-6 sm:p-8">
                <h2 className={`font-display font-semibold text-xl ${ink}`}>
                  What happens <span className="text-[#027DBC]">next</span>
                </h2>
                <ol className="mt-6 space-y-5">
                  {nextSteps.map((s, i) => (
                    <li key={s.title} className="flex items-start gap-4">
                      <span className="shrink-0 w-9 h-9 rounded-full bg-[#027DBC] text-white text-sm font-semibold flex items-center justify-center shadow-[0_8px_18px_-10px_rgba(2,125,188,0.9)]">
                        {i + 1}
                      </span>
                      <div className="pt-1">
                        <p className={`text-[15px] font-semibold ${ink}`}>{s.title}</p>
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 pt-5 border-t border-[#0596D9]/15 flex items-center gap-2 text-[13px] text-slate-600">
                  <ShieldCheck className="w-4 h-4 shrink-0 text-[#0596D9]" />
                  Strict non-disclosure &amp; privacy protected
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right column: project enquiry form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className={`${card} p-6 sm:p-10`}>
              {submitSuccess ? (
                <div className="py-10 text-center">
                  <span className="mx-auto w-16 h-16 rounded-full border border-[#0596D9]/35 bg-[#F0F9FF] text-[#0596D9] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </span>
                  <h3 className={`mt-5 font-display font-semibold text-2xl sm:text-[1.75rem] leading-tight tracking-[-0.03em] ${ink}`}>
                    Thank you! Your project enquiry has been <span className="text-[#0596D9]">received.</span>
                  </h3>
                  <p className="mt-4 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    We'll review your requirements and get back to you soon. A notification has been dispatched directly from the website to our engineering
                    leadership (<span className="font-semibold text-[#027DBC]">abtechsol660@gmail.com</span>). Your enquiry reference number is:
                  </p>
                  <div className={`mt-4 inline-block px-4 py-2 rounded-full bg-[#F0F9FF] border border-[#BAE6FD] text-sm font-semibold tabular-nums tracking-wide ${ink}`}>
                    {submittedId}
                  </div>
                  <div className="pt-8">
                    <button type="button" onClick={handleReset} className={btnOutline}>
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className={`font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] ${ink}`}>Project Specification Form</h2>
                    <p className="text-[13px] text-slate-500 mt-1.5">Fields marked with an asterisk (*) are required for architectural evaluation.</p>
                  </div>

                  {/* Name & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-fullName" className={labelCls}>
                        Full Name *
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ada Lovelace"
                        className={inputClass(errors.fullName)}
                        {...errProps('fullName')}
                      />
                      {err('fullName')}
                    </div>

                    <div>
                      <label htmlFor="contact-company" className={labelCls}>
                        Company / Organization
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Acme Enterprise"
                        className={inputClass()}
                      />
                    </div>
                  </div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-email" className={labelCls}>
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ada@company.com"
                        className={inputClass(errors.email)}
                        {...errProps('email')}
                      />
                      {err('email')}
                    </div>

                    <div>
                      <label htmlFor="contact-phone" className={labelCls}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className={inputClass(errors.phone)}
                        {...errProps('phone')}
                      />
                      {err('phone')}
                    </div>
                  </div>

                  {/* Country & Service Required */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-country" className={labelCls}>
                        Country / Region
                      </label>
                      <select id="contact-country" value={country} onChange={(e) => setCountry(e.target.value)} className={inputClass()}>
                        <option value="India">India</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Singapore">Singapore</option>
                        <option value="Canada">Canada</option>
                        <option value="Australia">Australia</option>
                        <option value="European Union">European Union</option>
                        <option value="Other">Other International</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-service" className={labelCls}>
                        Service Required *
                      </label>
                      <select id="contact-service" value={serviceRequired} onChange={(e) => setServiceRequired(e.target.value)} className={inputClass()}>
                        {servicesList.map((srv) => (
                          <option key={srv} value={srv}>
                            {srv}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="contact-projectType" className={labelCls}>
                        Project Type
                      </label>
                      <select id="contact-projectType" value={projectType} onChange={(e) => setProjectType(e.target.value)} className={inputClass()}>
                        <option>New Project from Scratch</option>
                        <option>Redesign / Replatforming</option>
                        <option>Adding AI / Advanced Features</option>
                        <option>Codebase Audit / Consulting</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-budget" className={labelCls}>
                        Estimated Budget
                      </label>
                      <select id="contact-budget" value={estimatedBudget} onChange={(e) => setEstimatedBudget(e.target.value)} className={inputClass()}>
                        <option>Starter Scope Tier</option>
                        <option>Business Application Tier</option>
                        <option>Professional Tier</option>
                        <option>Custom Enterprise Tier</option>
                        <option>Flexible / To Be Decided</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-timeline" className={labelCls}>
                        Target Timeline
                      </label>
                      <select id="contact-timeline" value={timeline} onChange={(e) => setTimeline(e.target.value)} className={inputClass()}>
                        <option>Urgent (Within 2 to 4 Weeks)</option>
                        <option>Within 1 to 2 Months</option>
                        <option>Within 2 to 4 Months</option>
                        <option>Flexible Exploration</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label htmlFor="contact-description" className={labelCls}>
                      Project Description & Requirements *
                    </label>
                    <textarea
                      id="contact-description"
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Please outline the business problem you are solving, desired user actions, and any existing tools or databases we need to integrate with..."
                      className={`${inputClass(errors.description)} h-auto py-3 resize-y`}
                      {...errProps('description')}
                    />
                    {err('description')}
                  </div>

                  {/* Referral Source */}
                  <div>
                    <label htmlFor="contact-heardFrom" className={labelCls}>
                      How did you hear about AB TechSol?
                    </label>
                    <select id="contact-heardFrom" value={heardFrom} onChange={(e) => setHeardFrom(e.target.value)} className={inputClass()}>
                      <option>Direct Search / Google</option>
                      <option>Client / Industry Referral</option>
                      <option>LinkedIn</option>
                      <option>GitHub</option>
                      <option>Tech Blog / Article</option>
                      <option>Other</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <SubmitButton busy={isSubmitting} busyLabel="Validating & dispatching enquiry…">
                      <Send className="w-4 h-4" />
                      <span>Send Project Enquiry</span>
                    </SubmitButton>
                    <span className="text-[12px] text-slate-500 text-center block mt-3">
                      Your details are held strictly confidential under privacy standards.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
