import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Check, Calculator, CheckCircle2, Info, Send } from 'lucide-react';
import { EnquirySubmission } from '../../types';
import { btnOutline, btnPrimary, IconCircle, ink } from '../common/ui';
import { inputClass, SubmitButton } from '../common/Form';
import { ModalSheet } from './ModalSheet';

interface ProjectEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitEnquiry: (enquiry: Partial<EnquirySubmission>) => void;
}

const projectTypes = [
  'Website Development',
  'Web Application',
  'Mobile App (Android/iOS)',
  'Custom Software & ERP',
  'AI & Automation Solution',
  'UI/UX Design & Prototyping',
  'Cloud Architecture & DevOps',
];

const businessTypes = [
  'Early-Stage Startup / Founder',
  'Small or Medium Business (SME)',
  'Established Enterprise',
  'Educational Institution / School',
  'Healthcare / Medical Clinic',
  'Retail / E-Commerce Brand',
  'FPO / Agricultural Enterprise',
];

const screenScales = [
  'Single Page / Landing (1-3 Views)',
  'Standard System (4-8 Views)',
  'Comprehensive Portal (9-18 Views)',
  'Complex Multi-Role Platform (18+ Views)',
];

const featureOptions = [
  'User Authentication & Roles (RBAC)',
  'Payment Gateway Integration (UPI / Cards)',
  'Custom Database & API Architecture',
  'AI / Computer Vision / Machine Learning',
  'Real-Time WebSocket Sync / Alerts',
  'Headless CMS for Content Editing',
  'Automated PDF Report / Invoicing Engine',
  'Multi-Warehouse Inventory Tracking',
  'Mobile Responsive Optimization',
  'Automated Daily Cloud Backups',
];

const timelineOptions = [
  'Urgent Priority (3 to 5 Weeks)',
  'Standard Pace (6 to 10 Weeks)',
  'Flexible Phased Milestones (2 to 4 Months)',
];

const budgetOptions = [
  'Starter Scope Tier',
  'Business Application Tier',
  'Professional / Custom Enterprise',
  'To Be Determined Based on Architecture',
];

const StepHead: React.FC<{ n: number; title: string; sub: string }> = ({ n, title, sub }) => (
  <div>
    <h3 className={`font-display font-semibold text-xl sm:text-[1.4rem] leading-snug tracking-[-0.02em] ${ink}`}>
      <span className="text-[#027DBC]">{n}.</span> {title}
    </h3>
    <p className="mt-1.5 text-sm text-slate-600">{sub}</p>
  </div>
);

/** Selectable answer tile: round marker for single choice, square for multi-select. */
const Option: React.FC<{ selected: boolean; onClick: () => void; multi?: boolean; children: React.ReactNode }> = ({
  selected,
  onClick,
  multi,
  children,
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={selected}
    className={`w-full min-h-12 px-4 py-3 rounded-2xl text-left border text-sm font-medium flex items-center justify-between gap-3 active:scale-[0.98] transition cursor-pointer ${
      selected ? 'bg-[#F0F9FF] border-[#0596D9] text-[#0B1A33]' : 'bg-white border-slate-200 text-slate-700 hover:border-[#BAE6FD] hover:bg-[#F5FBFF]'
    }`}
  >
    <span>{children}</span>
    <span
      aria-hidden
      className={`w-5 h-5 shrink-0 flex items-center justify-center border transition-colors ${multi ? 'rounded-md' : 'rounded-full'} ${
        selected ? 'bg-[#027DBC] border-[#027DBC] text-white' : 'border-slate-300 bg-white'
      }`}
    >
      {selected && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
    </span>
  </button>
);

const Row: React.FC<{ k: string; children: React.ReactNode }> = ({ k, children }) => (
  <div className="flex justify-between gap-4">
    <span className="text-slate-500 shrink-0">{k}</span>
    <span className={`text-right font-semibold ${ink}`}>{children}</span>
  </div>
);

const label = 'block text-[13px] font-semibold text-slate-700 mb-1.5';

export const ProjectEstimatorModal: React.FC<ProjectEstimatorModalProps> = ({ isOpen, onClose, onSubmitEnquiry }) => {
  const [step, setStep] = useState<number>(1);

  // Form State
  const [projectType, setProjectType] = useState<string>('Web Application');
  const [businessType, setBusinessType] = useState<string>('Small or Medium Business (SME)');
  const [screenScale, setScreenScale] = useState<string>('Standard System (4-8 Views)');
  const [features, setFeatures] = useState<string[]>(['User Authentication & Roles (RBAC)', 'Custom Database & API Architecture']);
  const [timeline, setTimeline] = useState<string>('Standard (1 to 2 Months)');
  const [budgetRange, setBudgetRange] = useState<string>('Custom Quote Based on Scope');

  // Contact info
  const [fullName, setFullName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleToggleFeature = (feat: string) => {
    if (features.includes(feat)) {
      setFeatures(features.filter((f) => f !== feat));
    } else {
      setFeatures([...features, feat]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      const compiledEnquiry: Partial<EnquirySubmission> = {
        fullName,
        companyName: company || undefined,
        email,
        phone: phone || '[NOT PROVIDED]',
        country: 'India',
        serviceRequired: projectType,
        projectType: `${businessType} | ${screenScale}`,
        estimatedBudget: budgetRange,
        timeline,
        description: `Interactive Estimator Submission:\n- Features: ${features.join(', ')}\n- Additional Notes: ${notes || 'None'}`,
        heardFrom: 'Interactive Project Estimator',
      };

      onSubmitEnquiry(compiledEnquiry);
      setIsSubmitting(false);
      setSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setStep(1);
    setSubmitted(false);
    onClose();
  };

  return (
    <ModalSheet
      open={isOpen}
      onClose={onClose}
      labelledBy="estimator-title"
      closeLabel="Close project estimator"
      width="max-w-2xl"
      header={
        <>
          <div className="flex items-center gap-3">
            <IconCircle icon={Calculator} />
            <div className="min-w-0">
              <h2 id="estimator-title" className={`font-display font-semibold text-lg leading-tight ${ink}`}>
                Project <span className="text-[#027DBC]">estimator</span>
              </h2>
              <p className="mt-0.5 text-[12px] text-slate-500">
                {submitted ? 'Request sent' : `Step ${step} of 7`} · Non-binding scope tool
              </p>
            </div>
          </div>
          <div
            className="absolute inset-x-0 -bottom-px h-1 bg-slate-100"
            role="progressbar"
            aria-label="Estimator progress"
            aria-valuemin={1}
            aria-valuemax={7}
            aria-valuenow={step}
          >
            <div className="h-full rounded-r-full bg-[#0EA5E9] transition-[width] duration-300" style={{ width: `${submitted ? 100 : (step / 7) * 100}%` }} />
          </div>
        </>
      }
      footer={
        !submitted && (
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className={`${btnOutline} disabled:opacity-30 disabled:pointer-events-none`}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            {step < 7 && (
              <button type="button" onClick={() => setStep(Math.min(7, step + 1))} className={btnPrimary}>
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )
      }
    >
      {submitted ? (
        <div className="py-4 text-center">
          <span className="mx-auto w-16 h-16 rounded-full border border-[#0596D9]/35 bg-[#F0F9FF] text-[#0596D9] flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </span>
          <h3 className={`mt-5 font-display font-semibold text-2xl sm:text-[1.75rem] tracking-[-0.03em] ${ink}`}>
            Quote request <span className="text-[#0596D9]">received</span>
          </h3>
          <p className="mt-3 text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Thank you, <strong className={ink}>{fullName}</strong>. We have compiled your parameters for <strong className={ink}>{projectType}</strong>. Our
            engineering lead will review your specifications and send a tailored proposal to <strong className={ink}>{email}</strong> within 24 business hours.
          </p>

          <div className="mt-6 p-4 rounded-[20px] bg-[#F5FBFF] border border-[#E0F2FE] max-w-md mx-auto text-left text-[13px] space-y-2">
            <Row k="Project">{projectType}</Row>
            <Row k="Scale">{screenScale}</Row>
            <Row k="Timeline">{timeline}</Row>
            <Row k="Features">{features.length} selected</Row>
          </div>

          <button type="button" onClick={handleReset} className={`${btnPrimary} mt-7`}>
            Done
          </button>
        </div>
      ) : (
        <div>
          {/* Step 1: Project Type */}
          {step === 1 && (
            <div className="space-y-5">
              <StepHead n={1} title="What type of digital solution do you need?" sub="Select the primary technology delivery category for your initiative." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {projectTypes.map((type) => (
                  <Option key={type} selected={projectType === type} onClick={() => setProjectType(type)}>
                    {type}
                  </Option>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Business Type */}
          {step === 2 && (
            <div className="space-y-5">
              <StepHead
                n={2}
                title="What describes your organization or business model?"
                sub="Helps us recommend compliance standards and system architectural patterns."
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {businessTypes.map((bType) => (
                  <Option key={bType} selected={businessType === bType} onClick={() => setBusinessType(bType)}>
                    {bType}
                  </Option>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Scope Scale */}
          {step === 3 && (
            <div className="space-y-5">
              <StepHead
                n={3}
                title="Approximate number of screens or user views?"
                sub="Gives us an estimate of frontend component density and state management complexity."
              />
              <div className="space-y-2.5">
                {screenScales.map((scale) => (
                  <Option key={scale} selected={screenScale === scale} onClick={() => setScreenScale(scale)}>
                    {scale}
                  </Option>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Required Features */}
          {step === 4 && (
            <div className="space-y-5">
              <StepHead n={4} title="What key technical features do you require?" sub="Select all modules that apply to your system architecture." />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {featureOptions.map((feat) => (
                  <Option key={feat} multi selected={features.includes(feat)} onClick={() => handleToggleFeature(feat)}>
                    {feat}
                  </Option>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Timeline */}
          {step === 5 && (
            <div className="space-y-5">
              <StepHead n={5} title="What is your preferred delivery timeline?" sub="Enables proper sprint team sizing and staging milestone allocation." />
              <div className="space-y-2.5">
                {timelineOptions.map((tOpt) => (
                  <Option key={tOpt} selected={timeline === tOpt} onClick={() => setTimeline(tOpt)}>
                    {tOpt}
                  </Option>
                ))}
              </div>
            </div>
          )}

          {/* Step 6: Budget Range & Non-Binding Notice */}
          {step === 6 && (
            <div className="space-y-5">
              <StepHead
                n={6}
                title="What budget bracket are you considering?"
                sub="Allows us to architect appropriate technology trade-offs without over-engineering."
              />
              <div className="space-y-2.5">
                {budgetOptions.map((bOpt) => (
                  <Option key={bOpt} selected={budgetRange === bOpt} onClick={() => setBudgetRange(bOpt)}>
                    {bOpt}
                  </Option>
                ))}
              </div>
              <div className="flex items-start gap-2.5 p-4 rounded-[20px] bg-[#F5FBFF] border border-[#E0F2FE] text-[13px] text-slate-700 leading-relaxed">
                <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#0596D9]" />
                <p>
                  <strong className={ink}>Transparency notice:</strong> This estimator generates non-binding scope parameters. Final itemized pricing is
                  provided only after requirements confirmation.
                </p>
              </div>
            </div>
          )}

          {/* Step 7: Contact Information */}
          {step === 7 && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <StepHead
                n={7}
                title="Where should we send your detailed technical scope estimate?"
                sub="Our lead engineer will compile an itemized scope and proposal document."
              />

              {/* Summary Recap Box */}
              <div className="p-4 rounded-[20px] bg-[#F5FBFF] border border-[#E0F2FE] text-[13px] space-y-2">
                <Row k="Solution">{projectType}</Row>
                <Row k="Scope">{screenScale}</Row>
                <Row k="Modules">
                  <span className="text-[#027DBC]">{features.length} selected</span>
                </Row>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="est-name" className={label}>
                    Full Name *
                  </label>
                  <input
                    id="est-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className={inputClass()}
                  />
                </div>
                <div>
                  <label htmlFor="est-email" className={label}>
                    Work Email *
                  </label>
                  <input
                    id="est-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@company.com"
                    className={inputClass()}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="est-phone" className={label}>
                    Phone Number
                  </label>
                  <input
                    id="est-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass()}
                  />
                </div>
                <div>
                  <label htmlFor="est-company" className={label}>
                    Company Name
                  </label>
                  <input
                    id="est-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Technologies"
                    className={inputClass()}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="est-notes" className={label}>
                  Additional Project Context (Optional)
                </label>
                <textarea
                  id="est-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any specific third-party APIs, legacy databases, or special features..."
                  className={`${inputClass()} h-auto py-2.5 resize-y`}
                />
              </div>

              <SubmitButton busy={isSubmitting} busyLabel="Compiling scope package…">
                <Send className="w-4 h-4" />
                <span>Request Detailed Itemized Quote</span>
              </SubmitButton>
            </form>
          )}
        </div>
      )}
    </ModalSheet>
  );
};
