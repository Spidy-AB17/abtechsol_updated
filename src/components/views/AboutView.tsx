import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Code2,
  Compass,
  Cpu,
  Download,
  Eye,
  GraduationCap,
  HeartHandshake,
  LifeBuoy,
  Lightbulb,
  LucideIcon,
  PenTool,
  Rocket,
  Route,
  Search,
  ShieldCheck,
  Target,
  Telescope,
  TrendingUp,
} from 'lucide-react';
import { Logo } from '../brand/Logo';
import { AB_TECHSOL_SVG } from '../../data/logoSvg';
import { servicesData } from '../../data/servicesData';
import { internshipPrograms } from '../../data/internshipsData';
import { projectsData } from '../../data/projectsData';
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
  IconCircle,
  ink,
  Reveal,
  sectionAlt,
  Sep,
  Skyline,
  StatBox,
  tintPanel,
} from '../common/ui';

interface AboutViewProps {
  onStartProject: () => void;
}

const label = 'text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500';

const values: { title: string; desc: string; icon: LucideIcon }[] = [
  { title: 'Innovation', desc: 'Looking for smarter, more efficient architecture instead of accepting the usual friction.', icon: Lightbulb },
  { title: 'Quality', desc: 'Clean, typed, modular code designed to survive production stress.', icon: ShieldCheck },
  { title: 'Integrity', desc: 'Honest technical advice. We tell clients when an idea does not need custom code.', icon: Target },
  { title: 'Transparency', desc: 'Clear roadmaps, visible code repositories and no hidden proprietary traps.', icon: Eye },
  { title: 'Client Success', desc: 'We measure success by how much time or money our software saves.', icon: HeartHandshake },
  { title: 'Continuous Learning', desc: 'Tracking emerging technology to separate genuine utility from empty hype.', icon: GraduationCap },
  { title: 'Long-Term Thinking', desc: 'Databases and codebases designed to grow gracefully for five years and more.', icon: Compass },
];

const process: { title: string; icon: LucideIcon }[] = [
  { title: 'Problem', icon: Search },
  { title: 'Strategy', icon: Route },
  { title: 'Design', icon: PenTool },
  { title: 'Technology', icon: Cpu },
  { title: 'Development', icon: Code2 },
  { title: 'Deployment', icon: Rocket },
  { title: 'Support', icon: LifeBuoy },
  { title: 'Growth', icon: TrendingUp },
];

const palette = [
  { name: 'Cyber Cyan', hex: '#38BDF8' },
  { name: 'Azure Blue', hex: '#0596D9' },
  { name: 'Obsidian Core', hex: '#07121F' },
];

export const AboutView: React.FC<AboutViewProps> = ({ onStartProject }) => {
  const [downloadCopied, setDownloadCopied] = useState(false);

  const handleDownloadSvg = () => {
    const blob = new Blob([AB_TECHSOL_SVG], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'ab-techsol-official-logo.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloadCopied(true);
    setTimeout(() => setDownloadCopied(false), 3000);
  };

  const scrollToValues = () => document.getElementById('values')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="bg-white text-slate-900">
      {/* ---------------------------------------------------------- hero */}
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
              <Eyebrow words={['Our story', 'Principles', 'People']} />
            </Reveal>
            <Reveal delay={0.05}>
              <DisplayTitle as="h1" accent="real problems." className="mt-6 text-[2.9rem] sm:text-[4rem] lg:text-[4.6rem]">
                Technology that solves
              </DisplayTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                AB TechSol was founded on a simple premise: software should be measured by business value, not technical complexity. We build modern digital
                products that turn ideas into dependable, scalable operations.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <button onClick={onStartProject} className={btnPrimary}>
                  Partner with us <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={scrollToValues} className={btnOutline}>
                  Our principles
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- stats */}
      <section className="pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className={`relative overflow-hidden ${tintPanel} px-5 pt-10 pb-32 sm:px-10 sm:pb-40`}>
              <Skyline className="absolute inset-x-0 bottom-px w-full h-32 sm:h-40 text-[#BAE6FD]" fillClassName="fill-white" />
              <div className="relative grid grid-cols-2 sm:grid-cols-4 gap-y-8 sm:divide-x divide-[#0596D9]/15">
                <StatBox top="Services" bottom="we offer" value={String(servicesData.length)} />
                <StatBox top="Internship" bottom="tracks" value={String(internshipPrograms.length)} />
                <StatBox top="Published" bottom="case studies" value={String(projectsData.length)} />
                <StatBox top="Guiding" bottom="principles" value={String(values.length)} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- mission & vision */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Why we"
            accent="Exist"
            sub={
              <>
                Mission
                <Sep />
                Vision
                <Sep />
                <Hi>long-term impact</Hi>
              </>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {[
              {
                icon: Rocket,
                kicker: 'Our mission',
                quote: 'To empower businesses with efficient, innovative and user-focused digital solutions.',
                text: 'We partner with organisations to find operational friction, design intuitive interfaces and build resilient software, so their teams can focus on growth.',
              },
              {
                icon: Telescope,
                kicker: 'Our vision',
                quote: 'To become a trusted technology partner known for quality, creativity and long-term impact.',
                text: 'We want to set the standard for high-integrity software in India and internationally, and show that real craftsmanship and transparent partnerships last.',
              },
            ].map((m, i) => (
              <Reveal key={m.kicker} delay={i * 0.06} className="h-full">
                <div className={`h-full p-8 sm:p-10 ${card}`}>
                  <div className="flex items-center gap-3">
                    <IconCircle icon={m.icon} size="md" />
                    <span className={label}>{m.kicker}</span>
                  </div>
                  <h3 className={`mt-6 font-display font-semibold text-xl sm:text-[1.4rem] leading-snug tracking-[-0.02em] ${ink}`}>"{m.quote}"</h3>
                  <AccentDash className="mt-5" />
                  <p className="mt-5 text-[15px] text-slate-600 leading-relaxed">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- values */}
      <section id="values" className={`scroll-mt-24 py-24 lg:py-28 ${sectionAlt}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Our"
            accent="Principles"
            sub={
              <>
                {values.length} principles
                <Sep />
                one promise: <Hi>no hidden traps</Hi>
              </>
            }
          />
          <div className="flex flex-wrap justify-center gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(25%-15px)]">
                <div className={`h-full p-6 ${card} ${hoverLift}`}>
                  <IconCircle icon={v.icon} size="md" />
                  <h3 className={`mt-5 font-display font-semibold text-lg ${ink}`}>{v.title}</h3>
                  <AccentDash />
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- how we work */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="How we"
            accent="Work"
            sub={
              <>
                Problem first
                <Sep />
                technology second
                <Sep />
                <Hi>support after launch</Hi>
              </>
            }
          />
          <Reveal className="text-center max-w-4xl mx-auto">
            <p className={`font-display font-bold text-[2rem] sm:text-[2.8rem] lg:text-[3.2rem] leading-[1.02] tracking-[-0.045em] ${ink}`}>
              We solve business problems, not <span className="text-[#0596D9]">fashionable trends</span>
            </p>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Many teams default to whatever stack is trending this month. We take the opposite stance: simplicity, strict type-checking, clean database indexes
              and modular components, over complex architecture nobody can maintain.
            </p>
          </Reveal>

          <ol className="mt-16 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-y-10 gap-x-4" aria-label="Our process">
            {process.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.06} className="flex flex-col items-center text-center">
                  <IconCircle icon={s.icon} size="lg" />
                  <span className="mt-4 text-[11px] font-semibold tabular-nums tracking-[0.16em] text-slate-500">{String(i + 1).padStart(2, '0')}</span>
                  <span className={`mt-1 font-display font-semibold text-[15px] ${ink}`}>{s.title}</span>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------------- founder */}
      <section className={`py-24 lg:py-28 ${sectionAlt}`}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle lead="Meet the" accent="Founder" />
          <Reveal>
            <div className={`p-8 sm:p-12 ${card}`}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
                  <span className="w-24 h-24 rounded-full border border-[#0596D9]/35 bg-[#F0F9FF] text-[#0596D9] flex items-center justify-center font-display font-semibold text-3xl">
                    AB
                  </span>
                  <h3 className={`mt-5 font-display font-semibold text-xl ${ink}`}>AB</h3>
                  <p className="mt-1 text-[13px] font-semibold text-[#027DBC]">Founder / Technology Lead</p>
                  <p className="mt-1 text-[13px] text-slate-500">AB TechSol · Software &amp; Digital Solutions</p>
                </div>

                <div className="md:col-span-8 space-y-4 text-[15px] text-slate-600 leading-relaxed">
                  <p>As Founder and Technology Lead, AB oversees system architecture, technical strategy and engineering quality across every client engagement.</p>
                  <p>
                    The focus is full-stack application architecture, database engineering and practical AI, always aimed at digital products that deliver
                    measurable operational value.
                  </p>
                  <div className="flex items-start gap-3 rounded-2xl bg-[#F5FBFF] border border-[#E0F2FE] p-4 text-[13px] text-slate-600">
                    <ShieldCheck className="w-5 h-5 text-[#0596D9] shrink-0" />
                    <p>
                      <strong className={ink}>Authenticity standard:</strong> AB TechSol operates with complete transparency. We do not invent employee counts,
                      awards or testimonials. Every client milestone is verifiable.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- brand */}
      <section className="py-24 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Our"
            accent="Brand"
            sub={
              <>
                Official mark
                <Sep />3 lockups
                <Sep />
                <Hi>free SVG download</Hi>
              </>
            }
          />
          <Reveal className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-[15px] text-slate-600 leading-relaxed max-w-2xl">
              An interlocking, slanted monogram that joins a rising <strong className={ink}>A</strong> with the twin loops of{' '}
              <strong className={ink}>B</strong> in a cyan-to-azure gradient, for precise engineering and steady digital progress.
            </p>
            <button onClick={handleDownloadSvg} className={`${btnOutline} shrink-0 self-start md:self-auto`}>
              {downloadCopied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>SVG downloaded</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download official vector (.SVG)</span>
                </>
              )}
            </button>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-10">
            {[
              { name: 'Primary horizontal lockup', logo: <Logo variant="horizontal" size="md" /> },
              { name: 'Stacked emblem', logo: <Logo variant="stacked" size="md" /> },
              { name: 'Digital mark / app icon', logo: <Logo variant="symbol" size="lg" /> },
            ].map((l, i) => (
              <Reveal key={l.name} delay={i * 0.06} className="h-full">
                <div className={`h-full p-6 min-h-[180px] flex flex-col items-center justify-center text-center ${card} ${hoverLift}`}>
                  <span className={`${label} mb-5`}>{l.name}</span>
                  {l.logo}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className={label}>Brand palette</span>
            {palette.map((c) => (
              <span key={c.hex} className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] border border-slate-200 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c.hex }} />
                {c.name} ({c.hex})
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- CTA */}
      <section className="pb-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#027DBC] to-[#0369A1] text-white px-8 py-14 sm:px-14 sm:py-16">
              <div aria-hidden className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)', backgroundSize: '20px 20px' }} />
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <h2 className="font-display font-semibold text-3xl sm:text-[2.6rem] tracking-[-0.04em] leading-[1.05]">Have a problem worth solving?</h2>
                  <p className="mt-3 text-white/90">Tell us what slows your team down. We'll tell you honestly whether it needs custom software.</p>
                </div>
                <button
                  onClick={onStartProject}
                  className="shrink-0 h-12 px-7 rounded-full bg-white text-[#0369A1] font-semibold hover:bg-slate-50 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.35)] active:scale-[0.97] transition inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Partner with AB TechSol <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
