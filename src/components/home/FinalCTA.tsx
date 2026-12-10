import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calculator, MessageSquare } from 'lucide-react';
import { btnOutline, btnPrimary, Reveal, Skyline } from '../common/ui';

interface FinalCTAProps {
  onStartProject: () => void;
  onOpenEstimator: () => void;
}

const Sky: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="text-[#0596D9] [text-shadow:0_0_8px_rgba(14,165,233,0.3),0_0_16px_rgba(14,165,233,0.12)]">{children}</span>
);

const lines = [
  <>Let <Sky>Ideas</Sky> Lead The Way</>,
  <>And <Sky>Code</Sky> Carry You To <Sky>Launch</Sky></>,
];

const ease = [0.22, 0.8, 0.3, 1] as const;

/** Closing banner over a sunrise skyline; sits directly above the dark footer. */
export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartProject, onOpenEstimator }) => (
  <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F0F9FF] to-[#E0F2FE] pt-24 lg:pt-28">
    <Reveal className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
      <h2 className="font-display font-extrabold text-[2.1rem] sm:text-5xl lg:text-[3.6rem] leading-[1.08] tracking-[-0.035em] text-[#0B1A33]">
        {lines.map((line, i) => (
          <span key={i} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
            <motion.span
              className="block"
              initial={{ y: '110%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.15 }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h2>
      <p className="mt-6 max-w-2xl mx-auto text-[17px] leading-relaxed text-slate-600">
        Tell us what you want to build or learn. We reply within one business day with clear next steps, and no obligation.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <button onClick={onStartProject} className={btnPrimary}>
          Start a Project <ArrowRight className="w-4 h-4" />
        </button>
        <a
          href="https://wa.me/918861375377?text=Hello%20AB%20TechSol,%20I'd%20like%20to%20discuss%20a%20project."
          target="_blank"
          rel="noopener noreferrer"
          className={btnOutline}
        >
          <MessageSquare className="w-4 h-4" /> Talk on WhatsApp
        </a>
      </div>
      <button
        onClick={onOpenEstimator}
        className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#027DBC] hover:underline underline-offset-4 cursor-pointer"
      >
        <Calculator className="w-4 h-4" /> Use the project estimator
      </button>
    </Reveal>
    <div aria-hidden className="relative mt-10 h-[220px] sm:h-[300px]">
      {/* The sun rises behind the city as the banner comes into view */}
      <motion.div
        className="absolute left-1/2 bottom-10 -translate-x-1/2 w-[720px] h-[360px] origin-bottom rounded-full bg-[radial-gradient(closest-side,rgba(14,165,233,0.35),transparent)]"
        initial={{ opacity: 0, scale: 0.45 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease }}
      />
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0.35, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease }}
      >
        <Skyline className="absolute inset-x-0 bottom-0 w-full h-full text-[#38BDF8]" fillClassName="fill-[#F2FAFF]" />
      </motion.div>
    </div>
  </section>
);
