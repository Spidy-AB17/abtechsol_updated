import React, { useRef, useState } from 'react';
import { ArrowRight, Clock, Lock, Mail, MapPin, MessageSquare, Phone, Search } from 'lucide-react';
import { Logo } from '../brand/Logo';
import { PageId } from '../../types';
import { servicesData } from '../../data/servicesData';
import { SEOGuideModal } from '../common/SEOGuideModal';

interface FooterProps {
  onNavigate: (page: PageId, targetId?: string) => void;
  onOpenService: (serviceId: string) => void;
  onOpenEstimator: () => void;
}

const quickLinks: { page: PageId; label: string }[] = [
  { page: 'about', label: 'About Us' },
  { page: 'projects', label: 'Projects' },
  { page: 'solutions', label: 'Solutions' },
  { page: 'process', label: 'Our Process' },
  { page: 'internships', label: 'Internships' },
  { page: 'student', label: 'Student Portal' },
  { page: 'careers', label: 'Careers' },
  { page: 'pricing', label: 'Pricing' },
  { page: 'blog', label: 'Blog' },
  { page: 'contact', label: 'Contact' },
];

const Heading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <h2 className="text-sm font-extrabold uppercase tracking-[0.04em] text-[#38BDF8]">{children}</h2>
);

const link = 'text-left text-slate-300 hover:text-white transition-colors cursor-pointer';

/** Dark navy footer with sky headings and an outlined wordmark, used on every page. */
export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenService, onOpenEstimator }) => {
  const [isSEOModalOpen, setIsSEOModalOpen] = useState(false);
  const markRef = useRef<HTMLDivElement>(null);

  // The outlined wordmark lights up sky blue around the pointer (CSS variables, no re-render).
  const trackPointer = (e: React.PointerEvent) => {
    const el = markRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const resetPointer = () => {
    markRef.current?.style.setProperty('--mx', '-999px');
    markRef.current?.style.setProperty('--my', '-999px');
  };

  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative isolate overflow-hidden bg-[#07111F] text-slate-300" onPointerMove={trackPointer} onPointerLeave={resetPointer}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          <div className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-white/10">
            <Logo variant="full" size="md" theme="dark" onClick={() => go('home')} />
            <p className="mt-5 text-[15px] leading-relaxed text-slate-300 max-w-sm">
              Custom websites, web apps and software for growing businesses, and mentor-led internships for the next generation of engineers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => go('contact')}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#027DBC] hover:bg-[#0369A1] text-white text-[13px] font-semibold uppercase tracking-[0.04em] active:scale-[0.97] transition cursor-pointer"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenEstimator}
                className="inline-flex items-center h-11 px-5 rounded-full border border-white/20 hover:border-[#38BDF8] text-[13px] font-semibold text-white active:scale-[0.97] transition cursor-pointer"
              >
                Estimate Project
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div>
              <Heading>Get in touch</Heading>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#38BDF8]" />
                  <span>Hassan, Karnataka, India</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-[#38BDF8]" />
                  <a href="tel:+918861375377" className={link}>
                    +91 88613 75377
                  </a>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-[#38BDF8]" />
                  <a href="mailto:abtechsol660@gmail.com" className={`${link} break-all`}>
                    abtechsol660@gmail.com
                  </a>
                </li>
                <li className="flex gap-3">
                  <MessageSquare className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" />
                  <a
                    href="https://wa.me/918861375377?text=Hello%20AB%20TechSol,%20I'd%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className={link}
                  >
                    Chat on WhatsApp
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock className="w-4 h-4 mt-0.5 shrink-0 text-[#38BDF8]" />
                  <span>Replies within one business day</span>
                </li>
              </ul>
            </div>

            <div>
              <Heading>Services</Heading>
              <ul className="mt-5 space-y-3 text-sm">
                {servicesData.slice(0, 7).map((s) => (
                  <li key={s.id}>
                    <button onClick={() => onOpenService(s.id)} className={link}>
                      {s.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <Heading>Quick links</Heading>
              <ul className="mt-5 grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-3 text-sm">
                {quickLinks.map((l) => (
                  <li key={l.page}>
                    <button onClick={() => go(l.page)} className={link}>
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={markRef}
        aria-hidden
        style={
          {
            '--mx': '-999px',
            '--my': '-999px',
            backgroundImage: 'radial-gradient(240px circle at var(--mx) var(--my), rgba(56,189,248,0.95), rgba(14,165,233,0.35) 45%, transparent 72%)',
          } as React.CSSProperties
        }
        className="pointer-events-none select-none text-center font-display font-extrabold uppercase leading-[0.8] tracking-[-0.02em] text-[17vw] lg:text-[190px] text-transparent bg-clip-text [-webkit-background-clip:text] [-webkit-text-stroke:1px_rgba(125,211,252,0.28)] -mb-[0.12em]"
      >
        AB TechSol
      </div>

      <div className="relative border-t border-white/10 bg-[#07111F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span>&copy; {new Date().getFullYear()} AB TechSol. All rights reserved.</span>
            <button onClick={() => go('privacy')} className="hover:text-white transition-colors cursor-pointer">
              Privacy
            </button>
            <button onClick={() => go('terms')} className="hover:text-white transition-colors cursor-pointer">
              Terms
            </button>
            <button onClick={() => go('cookies')} className="hover:text-white transition-colors cursor-pointer">
              Cookies
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <button onClick={() => setIsSEOModalOpen(true)} className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Search className="w-3.5 h-3.5" /> Google Search &amp; SEO
            </button>
            <button onClick={() => go('admin')} className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
              <Lock className="w-3.5 h-3.5" /> Admin
            </button>
            <span className="italic font-semibold text-[#38BDF8]">Building future-ready software</span>
          </div>
        </div>
      </div>

      <SEOGuideModal isOpen={isSEOModalOpen} onClose={() => setIsSEOModalOpen(false)} />
    </footer>
  );
};
