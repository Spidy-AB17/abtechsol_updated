import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Compass, Hammer, RefreshCw, ShieldCheck, Target, X, Zap } from 'lucide-react';
import { spring } from './ui';

const SEEN_KEY = 'ab_welcome_seen';

const values = [
  { icon: Target, label: 'Clarity' },
  { icon: Hammer, label: 'Craftsmanship' },
  { icon: ShieldCheck, label: 'Ownership' },
  { icon: RefreshCw, label: 'Continuous Improvement' },
  { icon: Compass, label: 'Right Mentorship' },
];

const Hl: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <strong className="font-semibold text-[#027DBC]">{children}</strong>
);

/** First-visit welcome card. Shown once per browser; `enabled` keeps it off portal/admin pages. */
export const WelcomePopup: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!enabled) return;
    try {
      if (localStorage.getItem(SEEN_KEY) === '1') return;
    } catch {
      return; // storage blocked: don't nag on every page load
    }
    const t = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(t);
  }, [enabled]);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* private mode: closing still works for this visit */
    }
  };

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]');
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-[#0B1A33]/45 backdrop-blur-[3px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={close}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            aria-describedby="welcome-desc"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={spring}
            className="relative w-full max-w-[620px] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[28px] bg-white px-5 pt-6 pb-5 sm:px-8 sm:pt-8 sm:pb-7 shadow-[0_40px_90px_-30px_rgba(11,26,51,0.55)]"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close welcome message"
              className="absolute top-4 right-4 w-11 h-11 rounded-full border border-[#0596D9]/60 text-[#027DBC] flex items-center justify-center hover:bg-[#F0F9FF] active:scale-95 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span aria-hidden className="block mx-auto w-14 h-1.5 rounded-full bg-[#0EA5E9]" />
            <h2
              id="welcome-title"
              className="mt-5 px-8 text-center font-display font-extrabold text-[1.55rem] sm:text-[2rem] leading-[1.12] tracking-[-0.035em] text-[#0B1A33]"
            >
              Where Ideas Meet Engineering,
              <span className="block text-[#0596D9]">Products &amp; Careers Take Off.</span>
            </h2>
            <span aria-hidden className="block mx-auto mt-4 w-14 h-1 rounded-full bg-[#0EA5E9]" />

            <ul className="mt-6 grid grid-cols-2 rounded-[20px] bg-[#F5FBFF] border border-[#E0F2FE] overflow-hidden">
              {values.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className={`flex flex-col items-center justify-center gap-2.5 px-3 py-5 sm:py-6 text-center border-[#E0F2FE] ${
                    i === values.length - 1 ? 'col-span-2' : 'border-b'
                  } ${i % 2 === 0 && i !== values.length - 1 ? 'border-r' : ''}`}
                >
                  <Icon className="w-8 h-8 text-[#0596D9]" strokeWidth={1.6} />
                  <span className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.04em] text-[#0B1A33]">{label}</span>
                </li>
              ))}
            </ul>

            <div id="welcome-desc" className="mt-6 space-y-3 text-center text-[14px] sm:text-[15px] leading-relaxed text-slate-600">
              <p>
                At AB TechSol, great software takes more than writing code. It takes <Hl>clarity, craftsmanship, ownership, continuous improvement</Hl>{' '}
                and the <Hl>right mentorship</Hl>.
              </p>
              <p>
                Whether you&apos;re a business with an idea or a student starting a tech career, we give you a place to plan, build, test, learn and
                ship, the way real product teams do.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-[20px] border border-[#0596D9]/50 bg-[#F5FBFF] p-4 sm:p-5">
              <span className="shrink-0 w-14 h-14 rounded-full bg-[#E0F2FE] text-[#0596D9] flex items-center justify-center">
                <Zap className="w-6 h-6" />
              </span>
              <span aria-hidden className="self-stretch w-px bg-[#0596D9]/30" />
              <div className="min-w-0 text-[13px] sm:text-sm leading-relaxed text-slate-600">
                <p className="font-semibold text-[#0B1A33]">Don&apos;t just take our word for it.</p>
                <p className="mt-1">
                  Browse our work, see how we build and teach, and <Hl>explore AB TechSol for yourself.</Hl>
                </p>
                <button
                  type="button"
                  onClick={close}
                  className="mt-3 inline-flex items-center h-10 px-5 rounded-full bg-[#027DBC] hover:bg-[#0369A1] text-white text-[13px] font-semibold active:scale-[0.97] transition cursor-pointer"
                >
                  Start exploring
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
