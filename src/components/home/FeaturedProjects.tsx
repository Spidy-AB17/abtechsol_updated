import React from 'react';
import { ArrowRight, Layers, Tag } from 'lucide-react';
import { projectsData } from '../../data/projectsData';
import { ProjectItem } from '../../types';
import { BraceTitle, Carousel, DotGrid, Hi, Reveal, Sep, card, hoverLift, ink } from '../common/ui';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
  onNavigateProjects: () => void;
}

const conceptCount = projectsData.filter((p) => p.badge === 'Concept Project').length;
const demoCount = projectsData.length - conceptCount;

export const FeaturedProjects: React.FC<FeaturedProjectsProps> = ({ onSelectProject, onNavigateProjects }) => (
  <section id="portfolio-section" className="py-24 lg:py-28 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <BraceTitle
        lead="Featured"
        accent="Projects"
        className="mb-8 lg:mb-10"
        sub={
          <>
            {projectsData.length} case studies
            <Sep />
            {conceptCount} concept · {demoCount} demo — <Hi>labelled honestly</Hi>
            <Sep />
            Architecture to outcomes
          </>
        }
      />

      <div className="flex justify-end mb-3">
        <button
          type="button"
          onClick={onNavigateProjects}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC] hover:text-[#0369A1] hover:underline underline-offset-4 active:scale-[0.97] transition cursor-pointer"
        >
          View all <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <Reveal>
        <Carousel label="Featured projects" itemClassName="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]">
          {projectsData.map((project) => {
            const extra = project.technologies.length - 3;
            return (
              <article key={project.id} className={`group h-full flex flex-col overflow-hidden ${card} ${hoverLift}`}>
                {/* Light sky header: honest label, name, domain */}
                <div className="relative overflow-hidden px-6 pt-5 pb-6 bg-gradient-to-br from-[#E0F2FE] via-[#F0F9FF] to-white border-b border-[#E0F2FE]">
                  <DotGrid />
                  <span className="relative inline-flex items-center rounded-full bg-white border border-[#BAE6FD] px-2.5 py-0.5 text-[12px] font-semibold text-[#027DBC]">
                    {project.badge}
                  </span>
                  <h3 className={`relative mt-7 font-display font-semibold text-2xl tracking-[-0.03em] ${ink}`}>{project.name}</h3>
                  <p className="relative mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-600">{project.industry}</p>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <p className="text-[15px] text-slate-600 leading-relaxed line-clamp-3">{project.summary}</p>
                  <ul className="mt-5 space-y-2.5 text-[13px] text-slate-600">
                    <li className="flex items-start gap-2.5">
                      <Layers className="w-4 h-4 mt-px text-[#0596D9] shrink-0" />
                      <span>
                        <span className={`font-semibold ${ink}`}>Stack:</span> {project.technologies.slice(0, 3).join(', ')}
                        {extra > 0 && ` +${extra}`}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Tag className="w-4 h-4 mt-px text-[#0596D9] shrink-0" />
                      <span>
                        <span className={`font-semibold ${ink}`}>Type:</span> {project.type}
                      </span>
                    </li>
                  </ul>
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      aria-label={`Read case study: ${project.name}`}
                      className="w-full h-12 rounded-xl border border-[#0596D9] text-[#027DBC] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#F0F9FF] active:scale-[0.97] transition cursor-pointer"
                    >
                      Read case study <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </Carousel>
      </Reveal>
    </div>
  </section>
);
