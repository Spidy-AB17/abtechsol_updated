import React from 'react';
import { ProjectItem } from '../../types';
import { ArrowRight, CheckCircle2, Layers, MousePointerClick, ShieldCheck, Target } from 'lucide-react';
import { AccentDash, btnOutline, btnPrimary, IconCircle, ink } from '../common/ui';
import { ModalSheet, sheetLabel } from './ModalSheet';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartProject: (projectType?: string) => void;
}

const chip = 'rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 text-slate-600 bg-white';

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose, onStartProject }) => (
  <ModalSheet
    open={!!project}
    onClose={onClose}
    labelledBy="case-study-title"
    closeLabel="Close case study"
    width="max-w-4xl"
    header={
      project && (
        <div className="pt-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className={sheetLabel}>Case study · {project.industry}</p>
          <span className="rounded-full px-2.5 py-0.5 text-[12px] font-medium border border-[#BAE6FD] bg-[#F0F9FF] text-[#027DBC]">{project.badge}</span>
        </div>
      )
    }
    footer={
      project && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="hidden sm:block text-[13px] text-slate-600">Want something similar built for your business?</p>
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
                onStartProject(project.name);
              }}
              className={`${btnPrimary} w-full sm:w-auto`}
            >
              Build something similar <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )
    }
  >
    {project && (
      <div className="space-y-9">
        <div>
          <h2 id="case-study-title" className={`font-display font-semibold text-[1.75rem] sm:text-[2.2rem] leading-[1.1] tracking-[-0.035em] ${ink}`}>
            {project.name}
            <span className="block mt-1 text-[1.5rem] sm:text-[1.75rem] text-[#0596D9]">{project.type}</span>
          </h2>
          <AccentDash />
          <p className="mt-4 text-[15px] sm:text-base text-slate-600 leading-relaxed">{project.summary}</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 p-5 sm:p-6 rounded-[20px] bg-[#F5FBFF] border border-[#E0F2FE]">
          <IconCircle icon={Target} />
          <div className="min-w-0">
            <h3 className={sheetLabel}>Business context &amp; challenge</h3>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">{project.clientChallenge}</p>
          </div>
        </div>

        <section>
          <h3 className={`${sheetLabel} mb-3`}>Engineering objectives</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.goals.map((goal) => (
              <li key={goal} className="p-3.5 rounded-2xl bg-white border border-slate-200 text-sm text-slate-700 flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0596D9] shrink-0 mt-0.5" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(
            [
              [Layers, 'System architecture', project.architecture],
              [MousePointerClick, 'UX & interaction strategy', project.uxStrategy],
            ] as const
          ).map(([Icon, title, text]) => (
            <section key={title} className="p-5 rounded-[20px] bg-white border border-slate-200/80 shadow-[0_10px_30px_-18px_rgba(11,26,51,0.2)]">
              <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#027DBC]">
                <Icon className="w-4 h-4 text-[#0596D9]" /> {title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{text}</p>
            </section>
          ))}
        </div>

        <section>
          <h3 className={`${sheetLabel} mb-3`}>Tech stack</h3>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((t) => (
              <span key={t} className={chip}>
                {t}
              </span>
            ))}
          </div>
        </section>

        <section>
          <h3 className={`${sheetLabel} mb-3`}>Key engineering milestones</h3>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {project.developmentHighlights.map((hl) => (
              <li key={hl} className="flex items-start gap-2.5">
                <span aria-hidden className="w-1.5 h-1.5 rounded-full bg-[#0EA5E9] shrink-0 mt-2" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="p-5 sm:p-6 rounded-[20px] bg-gradient-to-br from-[#EAF6FD] via-[#F5FBFF] to-[#EAF7FB] border border-[#0596D9]/15">
          <h3 className="flex items-center gap-2 mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#027DBC]">
            <ShieldCheck className="w-4 h-4 text-[#0596D9]" /> Test outcomes &amp; results
          </h3>
          <ul className="space-y-2.5 text-sm text-slate-700">
            {project.outcomes.map((out) => (
              <li key={out} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0596D9] shrink-0 mt-0.5" />
                <span>{out}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    )}
  </ModalSheet>
);
