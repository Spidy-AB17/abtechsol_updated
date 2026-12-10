import React, { useState } from 'react';
import { projectsData } from '../../data/projectsData';
import { ProjectItem } from '../../types';
import { ArrowRight, Layers, Lightbulb, MonitorPlay, Shapes } from 'lucide-react';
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
} from '../common/ui';

interface ProjectsViewProps {
  onSelectProject: (project: ProjectItem) => void;
  onStartProject: (projectTitle?: string) => void;
}

const conceptCount = projectsData.filter((p) => p.badge === 'Concept Project').length;
const demoCount = projectsData.length - conceptCount;

const filters = [
  { value: 'all', label: 'All projects', count: projectsData.length },
  { value: 'Concept Project', label: 'Concept projects', count: conceptCount },
  { value: 'Demo Project', label: 'Demo systems', count: demoCount },
];

const ProjectCard: React.FC<{ project: ProjectItem; onOpen: () => void; onBuild: () => void }> = ({ project, onOpen, onBuild }) => {
  const BadgeIcon = project.badge === 'Concept Project' ? Lightbulb : MonitorPlay;
  const extra = project.technologies.length - 3;
  return (
    <article className={`group h-full flex flex-col overflow-hidden ${card} ${hoverLift}`}>
      <div className="relative overflow-hidden px-6 pt-5 pb-6 bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-white border-b border-[#E0F2FE]">
        <DotGrid />
        <span className="relative inline-flex items-center gap-1.5 rounded-full bg-white border border-[#BAE6FD] px-2.5 py-0.5 text-[12px] font-semibold text-[#027DBC]">
          <BadgeIcon className="w-3.5 h-3.5" /> {project.badge}
        </span>
        <h3 className={`relative mt-8 font-display font-semibold text-[1.75rem] leading-none tracking-[-0.03em] ${ink}`}>{project.name}</h3>
        <p className="relative mt-2 text-[13px] text-slate-600">{project.industry}</p>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{project.summary}</p>
        <AccentDash className="mt-5" />
        <ul className="mt-5 space-y-2.5 text-[13px] text-slate-700">
          <li className="flex items-start gap-2.5">
            <Layers className="w-4 h-4 text-[#0596D9] shrink-0 mt-px" />
            <span>
              <span className="text-slate-500">Stack: </span>
              {project.technologies.slice(0, 3).join(', ')}
              {extra > 0 && ` +${extra}`}
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <Shapes className="w-4 h-4 text-[#0596D9] shrink-0 mt-px" />
            <span>
              <span className="text-slate-500">Type: </span>
              {project.type}
            </span>
          </li>
        </ul>

        <div className="mt-auto pt-6">
          <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              onClick={onOpen}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC] hover:text-[#0369A1] active:scale-[0.97] transition cursor-pointer"
            >
              Read case study
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button onClick={onBuild} className="text-[13px] font-medium text-slate-500 hover:text-[#027DBC] active:scale-[0.97] transition cursor-pointer">
              Build similar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onSelectProject, onStartProject }) => {
  const [filterType, setFilterType] = useState<string>('all');

  const filtered = filterType === 'all' ? projectsData : projectsData.filter((p) => p.badge === filterType);
  const scrollToProjects = () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="bg-white text-slate-900">
      {/* ---------------------------------------------------------- hero */}
      <section className="relative overflow-hidden pt-28 lg:pt-36 pb-16 lg:pb-20">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 88% 18%, rgba(5,150,217,0.12), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(14,165,233,0.08), transparent 70%)' }}
        />
        <DotGrid />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow words={['Prototypes', 'Systems', 'Case studies']} />
            </Reveal>
            <Reveal delay={0.05}>
              <DisplayTitle as="h1" accent="honestly labelled." className="mt-6 text-[2.9rem] sm:text-[4rem] lg:text-[4.6rem]">
                Engineered prototypes,
              </DisplayTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Architecture prototypes and demo systems built by AB TechSol. In line with our transparency commitment, every project is marked as a Concept or
                Demo project until it runs in a full production deployment.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <button onClick={() => onStartProject()} className={btnPrimary}>
                  Start a project <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={scrollToProjects} className={btnOutline}>
                  Browse case studies
                </button>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <IconLabel icon={Layers} top={`${projectsData.length} case`} bottom="studies" />
                <IconLabel icon={Lightbulb} top={`${conceptCount} concept`} bottom={conceptCount === 1 ? 'project' : 'projects'} />
                <IconLabel icon={MonitorPlay} top={`${demoCount} demo`} bottom={demoCount === 1 ? 'system' : 'systems'} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- projects */}
      <section id="projects" className="scroll-mt-24 py-24 lg:py-28 bg-[#F4FAFE] border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Our"
            accent="Projects"
            sub={
              <>
                {projectsData.length} case studies
                <Sep />
                every one <Hi>honestly labelled</Hi>
                <Sep />
                concept · demo
              </>
            }
            className="mb-10"
          />

          <Reveal className="mb-10 flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilterType(f.value)}
                aria-pressed={filterType === f.value}
                className={`h-10 px-5 rounded-full text-sm font-semibold border active:scale-[0.97] transition cursor-pointer ${
                  filterType === f.value
                    ? 'bg-[#027DBC] border-[#027DBC] text-white shadow-[0_10px_24px_-12px_rgba(2,125,188,0.8)]'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-[#027DBC]/50 hover:text-[#027DBC]'
                }`}
              >
                {f.label} ({f.count})
              </button>
            ))}
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <Reveal key={project.id} delay={i * 0.06} className="h-full">
                <ProjectCard project={project} onOpen={() => onSelectProject(project)} onBuild={() => onStartProject(project.name)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- CTA */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#027DBC] to-[#0369A1] text-white px-8 py-14 sm:px-14 sm:py-16">
              <div aria-hidden className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '20px 20px' }} />
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h2 className="font-display font-semibold text-3xl sm:text-[2.6rem] tracking-[-0.04em] leading-[1.05]">Have a similar system in mind?</h2>
                  <p className="mt-3 text-white/90">Tell us the problem. We'll come back with an honest scope and a plan to build it.</p>
                </div>
                <button
                  onClick={() => onStartProject()}
                  className="shrink-0 h-12 px-7 rounded-full bg-white text-[#0369A1] font-semibold hover:bg-slate-50 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.35)] active:scale-[0.97] transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Start a project <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
