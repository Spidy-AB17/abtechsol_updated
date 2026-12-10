import React, { useState } from 'react';
import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  CheckCircle2,
  Code,
  Code2,
  GitPullRequest,
  GraduationCap,
  Heart,
  Info,
  Laptop,
  Layers,
  LucideIcon,
  MapPin,
  PenTool,
  Send,
  Server,
} from 'lucide-react';
import { inputClass } from '../common/Form';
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
  IconLabel,
  ink,
  Reveal,
  sectionAlt,
  Sep,
  Skyline,
  tintPanel,
} from '../common/ui';

// Tracks we accept speculative profiles for. `option` is the value submitted by the form's role select.
const tracks: { option: string; title: string; focus: string; kind: string; icon: LucideIcon }[] = [
  { option: 'Frontend Engineering (React / TS)', title: 'Frontend Engineering', focus: 'React · TypeScript', kind: 'Speculative profile', icon: Code2 },
  { option: 'Backend Systems (Node / Python / SQL)', title: 'Backend Systems', focus: 'Node · Python · SQL', kind: 'Speculative profile', icon: Server },
  { option: 'Full-Stack Web Development', title: 'Full-Stack Web Development', focus: 'Frontend + backend', kind: 'Speculative profile', icon: Layers },
  { option: 'UI/UX Product Design', title: 'UI/UX Product Design', focus: 'Product & interface design', kind: 'Speculative profile', icon: PenTool },
  { option: 'AI / ML Engineering Intern', title: 'AI / ML Engineering', focus: 'Applied AI & machine learning', kind: 'Internship inquiry', icon: BrainCircuit },
];

const culture: { title: string; text: string; icon: LucideIcon }[] = [
  { title: 'High code standards', text: 'Static typing, atomic commits, automated unit tests and thorough pull-request reviews.', icon: Code },
  {
    title: 'Mentorship & growth',
    text: 'Junior engineers and interns work directly alongside senior architects, with real exposure to production deployments.',
    icon: GraduationCap,
  },
  { title: 'Remote-first balance', text: 'Outcomes and shipped software over micromanaged hours. Flexible working with clear async communication.', icon: Heart },
];

const fieldLabel = 'block text-[13px] font-semibold text-slate-700 mb-1.5';

export const CareersView: React.FC = () => {
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantRole, setApplicantRole] = useState(tracks[0].option);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [bio, setBio] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;
    setSubmitted(true);
  };

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const applyFor = (option: string) => {
    setApplicantRole(option);
    scrollTo('apply');
  };

  return (
    <div className="bg-white text-slate-900">
      {/* ---------------------------------------------------------- hero */}
      <section className="relative overflow-hidden pt-28 lg:pt-36 pb-40 sm:pb-48">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{ background: 'radial-gradient(55% 60% at 88% 18%, rgba(5,150,217,0.12), transparent 70%), radial-gradient(40% 50% at 0% 0%, rgba(14,165,233,0.08), transparent 70%)' }}
        />
        <DotGrid />
        <Skyline className="absolute inset-x-0 bottom-px w-full h-36 sm:h-44 text-[#BAE6FD]" fillClassName="fill-white" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow words={['Build', 'Learn', 'Own it']} />
            </Reveal>
            <Reveal delay={0.05}>
              <DisplayTitle as="h1" accent="technical rigor." className="mt-6 text-[2.9rem] sm:text-[4rem] lg:text-[4.6rem]">
                Craft software with
              </DisplayTitle>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-[1.05rem] sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                AB TechSol is a remote-first team built on continuous learning, deep ownership of the systems we ship and zero bureaucratic posturing. We write
                clean code and respect the craft.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <button onClick={() => scrollTo('apply')} className={btnPrimary}>
                  Send your profile <ArrowRight className="w-4 h-4" />
                </button>
                <button onClick={() => scrollTo('tracks')} className={btnOutline}>
                  See role tracks
                </button>
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <IconLabel icon={Laptop} top="Remote-first" bottom="culture" />
                <IconLabel icon={GraduationCap} top="Mentored by" bottom="senior engineers" />
                <IconLabel icon={GitPullRequest} top="Peer-reviewed" bottom="pull requests" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- vacancy status (truth in advertising) */}
      <section className="pt-4 pb-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className={`${tintPanel} p-8 sm:p-10 flex flex-col sm:flex-row gap-5 sm:items-start`}>
              <IconCircle icon={Info} size="md" />
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">Current vacancy status</span>
                <h2 className={`mt-1 font-display font-semibold text-xl sm:text-2xl tracking-[-0.02em] ${ink}`}>No active external job openings right now.</h2>
                <p className="mt-3 text-[15px] text-slate-600 leading-relaxed max-w-3xl">
                  We don't invent job listings. Our core development team is fully allocated today, but we welcome speculative profiles and internship inquiries
                  from talented frontend, backend and AI developers for upcoming project cycles.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- role tracks */}
      <section id="tracks" className="scroll-mt-24 pb-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Role"
            accent="Tracks"
            sub={
              <>
                {tracks.length} tracks
                <Sep />
                remote-first
                <Sep />
                <Hi>profiles kept on file</Hi>
              </>
            }
          />
          <div className="flex flex-wrap justify-center gap-5">
            {tracks.map((t, i) => (
              <Reveal key={t.option} delay={i * 0.06} className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.34px)]">
                <article className={`group h-full flex flex-col p-6 ${card} ${hoverLift}`}>
                  <div className="flex items-start gap-3.5">
                    <span className="w-12 h-12 rounded-2xl bg-[#F0F9FF] border border-[#E0F2FE] text-[#0596D9] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                      <t.icon className="w-6 h-6" />
                    </span>
                    <div className="min-w-0">
                      <h3 className={`font-display font-semibold text-lg leading-snug ${ink}`}>{t.title}</h3>
                      <p className="text-[13px] text-slate-500">{t.focus}</p>
                    </div>
                  </div>
                  <AccentDash className="mt-5" />
                  <ul className="mt-5 space-y-2 text-[13px] text-slate-700">
                    <li className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#0596D9]" /> Remote-first
                    </li>
                    <li className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-[#0596D9]" /> {t.kind}
                    </li>
                  </ul>
                  <button
                    onClick={() => applyFor(t.option)}
                    className="mt-auto pt-6 self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC] hover:text-[#0369A1] active:scale-[0.97] transition cursor-pointer"
                  >
                    Send a profile for this track <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- culture */}
      <section className={`py-24 lg:py-28 ${sectionAlt}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Life at"
            accent="AB TechSol"
            sub={
              <>
                Clean code
                <Sep />
                mentorship
                <Sep />
                <Hi>remote-first balance</Hi>
              </>
            }
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {culture.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="h-full">
                <div className={`h-full p-8 text-center ${card} ${hoverLift}`}>
                  <span className="flex justify-center">
                    <IconCircle icon={c.icon} size="lg" />
                  </span>
                  <h3 className={`mt-5 font-display font-semibold text-xl ${ink}`}>{c.title}</h3>
                  <AccentDash className="mt-3 mx-auto" />
                  <p className="mt-4 text-sm text-slate-600 leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- application */}
      <section id="apply" className="scroll-mt-24 py-24 lg:py-28">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <BraceTitle
            lead="Send your"
            accent="Profile"
            sub={
              <>
                Future talent pipeline
                <Sep />
                <Hi>speculative profiles</Hi> & internship inquiries
              </>
            }
          />
          <Reveal>
            <div className={`p-6 sm:p-10 ${card}`}>
              <div className="mb-6">
                <h3 className={`font-display font-semibold text-xl ${ink}`}>Submit a speculative profile or internship inquiry</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  Share your GitHub, portfolio and areas of interest. We keep outstanding talent on file and reach out when a matching engagement opens.
                </p>
              </div>

              {submitted ? (
                <div role="status" className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
                  <div className={`text-base font-semibold ${ink}`}>Application profile received</div>
                  <p className="text-sm text-slate-600">
                    Thank you, {applicantName}. Your profile has been logged into our talent roster. If an engagement matching your skills opens, our team will
                    reach out directly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplication} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="careers-name" className={fieldLabel}>
                        Your Name *
                      </label>
                      <input
                        id="careers-name"
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="Ada Lovelace"
                        className={inputClass()}
                      />
                    </div>
                    <div>
                      <label htmlFor="careers-email" className={fieldLabel}>
                        Your Email *
                      </label>
                      <input
                        id="careers-email"
                        type="email"
                        required
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="ada@domain.com"
                        className={inputClass()}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="careers-role" className={fieldLabel}>
                        Target Role Track
                      </label>
                      <select id="careers-role" value={applicantRole} onChange={(e) => setApplicantRole(e.target.value)} className={inputClass()}>
                        {tracks.map((t) => (
                          <option key={t.option}>{t.option}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="careers-portfolio" className={fieldLabel}>
                        GitHub or Portfolio Link
                      </label>
                      <input
                        id="careers-portfolio"
                        type="url"
                        value={portfolioUrl}
                        onChange={(e) => setPortfolioUrl(e.target.value)}
                        placeholder="https://github.com/username"
                        className={inputClass()}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="careers-bio" className={fieldLabel}>
                      Brief Introduction & Key Technologies
                    </label>
                    <textarea
                      id="careers-bio"
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Tell us about complex projects you have built, open-source work, or technologies you love..."
                      className={`${inputClass()} h-auto py-3 resize-y`}
                    />
                  </div>

                  <button type="submit" className={`${btnPrimary} w-full`}>
                    <Send className="w-4 h-4" />
                    <span>Submit Speculative Profile</span>
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
