import React, { useState, useEffect } from 'react';
import { Logo } from '../brand/Logo';
import { PageId } from '../../types';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight,
  Calculator,
  Database,
  ShieldCheck,
  GraduationCap,
  Lock
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, targetId?: string) => void;
  onOpenEstimator: () => void;
  newEnquiriesCount?: number;
  isAdminAuthenticated?: boolean;
  isStudentSignedIn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenEstimator,
  newEnquiriesCount = 0,
  isAdminAuthenticated = false,
  isStudentSignedIn = false,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; page: PageId; isDropdown?: boolean }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Services', page: 'services' },
    { label: 'Internships', page: 'internships' },
    { label: 'Projects', page: 'projects' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'About', page: 'about' },
  ];

  const handleLinkClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setResourcesOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Zone 1: Brand Wordmark */}
        <div className="shrink-0">
          <Logo
            variant="horizontal"
            size="md"
            onClick={() => handleLinkClick('home')}
            className="cursor-pointer"
          />
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 lg:mx-6 text-[13px] font-medium tracking-[0.03em] [&>button]:uppercase [&>div>button]:uppercase text-[#1B2536]">
          {navLinks.map((item) => (
            <button
              key={item.page}
              onClick={() => handleLinkClick(item.page)}
              className={`transition-colors py-1 relative text-left cursor-pointer ${
                currentPage === item.page
                  ? 'text-[#0596D9] font-semibold'
                  : "hover:text-[#0596D9] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#0596D9] after:scale-x-0 after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:after:scale-x-100"
              }`}
            >
              {item.label}
              {item.page === 'internships' && currentPage !== 'internships' && (
                <span aria-hidden className="absolute -top-0.5 -right-2 w-1.5 h-1.5">
                  <span className="absolute inset-0 rounded-full bg-[#0EA5E9] motion-safe:animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
                  <span className="absolute inset-0 rounded-full bg-[#0596D9]" />
                </span>
              )}
              {currentPage === item.page && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0596D9] rounded-full" />
              )}
            </button>
          ))}

          {/* Resources Dropdown */}
          <div className="relative">
            <button
              onClick={() => setResourcesOpen(!resourcesOpen)}
              className={`flex items-center gap-1 py-1 cursor-pointer transition-colors ${
                ['blog', 'careers', 'process', 'technologies', 'solutions'].includes(currentPage)
                  ? 'text-[#0596D9] font-semibold'
                  : 'hover:text-[#0596D9]'
              }`}
            >
              <span>Resources</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${resourcesOpen ? 'rotate-180' : ''}`} />
            </button>

            {resourcesOpen && (
              <div 
                className="absolute top-full right-0 mt-3 w-56 bg-white rounded-2xl shadow-[0_24px_60px_-24px_rgba(11,26,51,0.35)] border border-slate-200/80 p-1.5 z-50 normal-case tracking-normal animate-in fade-in slide-in-from-top-2 duration-150"
                onMouseLeave={() => setResourcesOpen(false)}
              >
                <button
                  onClick={() => handleLinkClick('solutions')}
                  className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 hover:bg-[#F0F9FF] hover:text-[#027DBC] transition-colors"
                >
                  Industry Solutions
                </button>
                <button
                  onClick={() => handleLinkClick('process')}
                  className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 hover:bg-[#F0F9FF] hover:text-[#027DBC] transition-colors"
                >
                  Our Process
                </button>
                <button
                  onClick={() => handleLinkClick('technologies')}
                  className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 hover:bg-[#F0F9FF] hover:text-[#027DBC] transition-colors"
                >
                  Technologies
                </button>
                <button
                  onClick={() => handleLinkClick('blog')}
                  className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 hover:bg-[#F0F9FF] hover:text-[#027DBC] transition-colors"
                >
                  Tech Blog & Insights
                </button>
                <button
                  onClick={() => handleLinkClick('careers')}
                  className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 hover:bg-[#F0F9FF] hover:text-[#027DBC] transition-colors"
                >
                  Careers & Culture
                </button>
                <button
                  onClick={() => {
                    handleLinkClick('home');
                    setTimeout(() => {
                      document.getElementById('faq-section')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }}
                  className="w-full text-left px-3.5 py-2 rounded-xl text-sm text-slate-700 hover:bg-[#F0F9FF] hover:text-[#027DBC] transition-colors"
                >
                  Frequently Asked Questions
                </button>
                <div className="border-t border-slate-100 my-1" />
                <button
                  onClick={() => handleLinkClick('enquiry-tracker')}
                  className="w-full text-left px-4 py-2 text-xs font-semibold text-[#027DBC] hover:bg-slate-50 transition-colors flex items-center justify-between"
                >
                  <span>Admin sign in</span>
                  <Lock className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleLinkClick('contact')}
            className={`transition-colors py-1 cursor-pointer ${
              currentPage === 'contact'
                ? 'text-[#0596D9] font-semibold'
                : 'hover:text-[#0596D9]'
            }`}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Admin chip: only visible to a signed-in admin */}
          {isAdminAuthenticated && (
            <button
              onClick={() => handleLinkClick('admin')}
              title="Admin dashboard"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 h-10 text-xs font-semibold rounded-full border border-emerald-500/30 text-emerald-600 hover:bg-emerald-500/10 transition-all cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
              {newEnquiriesCount > 0 && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
            </button>
          )}

          {/* Student Portal */}
          <button
            onClick={() => handleLinkClick('student')}
            title={isStudentSignedIn ? 'My student portal' : 'Student portal sign in'}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 xl:px-4 h-10 text-xs font-semibold rounded-full transition-all cursor-pointer whitespace-nowrap ${
              currentPage === 'student'
                ? 'bg-slate-900 text-white'
                : 'border border-[#027DBC]/35 text-[#027DBC] hover:border-[#027DBC] hover:bg-[#0596D9]/5'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span className="hidden xl:inline">{isStudentSignedIn ? 'My Portal' : 'Student Portal'}</span>
          </button>

          {/* Project Estimator Quick Trigger */}
          <button
            onClick={onOpenEstimator}
            title="Project cost estimator"
            aria-label="Open project cost estimator"
            className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-700 hover:border-[#0596D9] hover:text-[#0596D9] transition-all cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-[#0596D9]" />
          </button>

          {/* Primary CTA */}
          <button
            onClick={() => handleLinkClick('contact')}
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 h-10 text-xs font-semibold uppercase tracking-[0.04em] text-white bg-[#027DBC] hover:bg-[#0369A1] active:scale-[0.97] rounded-full shadow-[0_10px_22px_-10px_rgba(2,125,188,0.8)] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>Start Project</span>
            <ArrowRight className="hidden sm:block w-3.5 h-3.5" />
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-6 shadow-2xl max-h-[85vh] overflow-y-auto">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <button
                key={item.page}
                onClick={() => handleLinkClick(item.page)}
                className={`text-left py-2 text-base font-medium transition-colors ${
                  currentPage === item.page
                    ? 'text-[#0596D9] font-semibold'
                    : 'text-slate-800 hover:text-[#0596D9]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-slate-200 my-2 pt-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 block mb-2">
                Resources
              </span>
              <button
                onClick={() => handleLinkClick('student')}
                className="w-full text-left py-2 text-sm font-semibold text-[#0596D9] flex items-center gap-2"
              >
                <GraduationCap className="w-4 h-4" />
                {isStudentSignedIn ? 'My Student Portal' : 'Student Portal: Sign in'}
              </button>
              <button
                onClick={() => handleLinkClick('solutions')}
                className="w-full text-left py-2 text-sm text-slate-700"
              >
                Industry Solutions
              </button>
              <button
                onClick={() => handleLinkClick('process')}
                className="w-full text-left py-2 text-sm text-slate-700"
              >
                Our Process
              </button>
              <button
                onClick={() => handleLinkClick('technologies')}
                className="w-full text-left py-2 text-sm text-slate-700"
              >
                Technologies
              </button>
              <button
                onClick={() => handleLinkClick('blog')}
                className="w-full text-left py-2 text-sm text-slate-700"
              >
                Tech Blog & Insights
              </button>
              <button
                onClick={() => handleLinkClick('careers')}
                className="w-full text-left py-2 text-sm text-slate-700"
              >
                Careers & Culture
              </button>
              <button
                onClick={() => handleLinkClick('pricing')}
                className="w-full text-left py-2 text-sm text-slate-700"
              >
                Pricing & Packages
              </button>
              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full text-left py-2 text-sm font-semibold text-[#0596D9]"
              >
                Contact & Enquiries
              </button>
              <button
                onClick={() => handleLinkClick('enquiry-tracker')}
                className="w-full text-left py-2 text-xs font-semibold text-[#027DBC] flex items-center justify-between"
              >
                <span>Admin sign in</span>
                <Lock className="w-3 h-3" />
              </button>
            </div>

            
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimator();
                }}
                className="w-full py-2.5 px-4 rounded-lg border border-slate-300 text-sm font-medium text-slate-800 flex items-center justify-center gap-2"
              >
                <Calculator className="w-4 h-4 text-[#0596D9]" />
                Interactive Project Estimator
              </button>
              <button
                onClick={() => handleLinkClick('contact')}
                className="w-full py-2.5 px-4 rounded-lg bg-[#0596D9] text-white text-sm font-semibold flex items-center justify-center gap-2"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
