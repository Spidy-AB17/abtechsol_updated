import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Plus, Search } from 'lucide-react';
import { faqData } from '../../data/faqData';
import { BraceTitle, Hi, Reveal, Sep, ink, sectionAlt, spring } from '../common/ui';

const categories = [
  { id: 'all', label: 'All Questions' },
  { id: 'general', label: 'General' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'process', label: 'Process' },
  { id: 'technical', label: 'Technical' },
  { id: 'support', label: 'Support' },
];

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(faqData[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCat, setSelectedCat] = useState<string>('all');

  const query = searchQuery.toLowerCase();
  const filteredFaqs = faqData.filter(
    (item) =>
      (selectedCat === 'all' || item.category === selectedCat) &&
      (item.question.toLowerCase().includes(query) || item.answer.toLowerCase().includes(query)),
  );

  return (
    <section id="faq-section" className={`py-24 lg:py-28 ${sectionAlt}`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <BraceTitle
          lead="Your"
          accent="Questions"
          className="mb-10 lg:mb-12"
          sub={
            <>
              {faqData.length} straight answers
              <Sep />
              Pricing, process, <Hi>code ownership</Hi>
              <Sep />
              Support
            </>
          }
        />

        {/* Search & filter */}
        <Reveal className="mb-8">
          <div className="relative">
            <Search aria-hidden className="w-4 h-4 text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search questions"
              placeholder="Search questions (e.g. pricing, source code, hosting)..."
              className={`w-full h-12 pl-11 pr-5 rounded-full bg-white border border-slate-300 text-[15px] ${ink} placeholder:text-slate-500 shadow-[0_10px_30px_-22px_rgba(11,26,51,0.35)] focus:outline-none focus:border-[#0596D9] focus:ring-4 focus:ring-[#0EA5E9]/20 transition`}
            />
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {categories.map((c) => {
              const active = selectedCat === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCat(c.id)}
                  aria-pressed={active}
                  className={`h-9 px-4 rounded-full border text-[13px] font-semibold whitespace-nowrap active:scale-[0.97] transition cursor-pointer ${
                    active
                      ? 'bg-[#027DBC] border-[#027DBC] text-white'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-[#0596D9] hover:text-[#027DBC]'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Accordion */}
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-600 bg-white rounded-2xl border border-slate-200/80">
              No matching questions found for "{searchQuery}". Please contact us directly for specific inquiries.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `faq-panel-${faq.id}`;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl bg-white border transition-[box-shadow,border-color] duration-300 ${
                    isOpen
                      ? 'border-[#0596D9]/30 shadow-[0_16px_40px_-24px_rgba(11,26,51,0.35)]'
                      : 'border-slate-200/80 shadow-[0_10px_30px_-24px_rgba(11,26,51,0.25)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full px-5 sm:px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0596D9]"
                  >
                    <span className={`text-[15px] sm:text-base font-semibold ${ink}`}>{faq.question}</span>
                    <span
                      aria-hidden
                      className={`w-8 h-8 shrink-0 rounded-full border flex items-center justify-center text-[#0596D9] transition-[transform,background-color,border-color] duration-300 ${
                        isOpen ? 'rotate-45 border-[#0596D9]/40 bg-[#F0F9FF]' : 'border-slate-200'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={spring}
                        className="overflow-hidden"
                      >
                        <p className="px-5 sm:px-6 pb-5 text-[15px] text-slate-600 leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
