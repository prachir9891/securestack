import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqAccordion({ items, dark = false, showIndex = false }) {
  const [openIndex, setOpenIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-3.5">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const numLabel = String(idx + 1).padStart(2, '0');

        if (dark) {
          return (
            <motion.div
              key={item.question}
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.25) }}
              className={`group relative overflow-hidden rounded-2xl border transition-all duration-200 ${
                isOpen
                  ? 'border-brand-amber bg-gradient-to-br from-[#0B2D6B] to-[#06183D] shadow-elevated'
                  : 'border-white/15 bg-[#071A3E]/85 hover:border-brand-sky/50 hover:bg-[#09214E]'
              }`}
            >
              {/* Active left amber accent bar */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-200 ${
                  isOpen ? 'bg-brand-amber opacity-100' : 'bg-brand-sky opacity-0 group-hover:opacity-60'
                }`}
              />

              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {showIndex && (
                    <span
                      className={`shrink-0 h-8 w-8 rounded-xl text-xs font-extrabold flex items-center justify-center transition-colors duration-200 ${
                        isOpen
                          ? 'bg-brand-amber text-brand-charcoal shadow-amber'
                          : 'bg-white/10 text-brand-sky border border-white/10'
                      }`}
                    >
                      {numLabel}
                    </span>
                  )}
                  <span
                    className={`font-heading font-bold text-base sm:text-lg leading-snug transition-colors ${
                      isOpen ? 'text-white' : 'text-slate-100 group-hover:text-white'
                    }`}
                  >
                    {item.question}
                  </span>
                </div>

                <span
                  className={`shrink-0 h-9 w-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isOpen
                      ? 'bg-brand-amber text-brand-charcoal rotate-180 shadow-amber'
                      : 'bg-white/10 text-white border border-white/15 group-hover:border-brand-amber/60'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-6 pb-5 pt-1">
                      <div className="rounded-xl border border-white/10 bg-[#030D2E]/80 p-4 sm:p-5 space-y-2">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-amber">
                          <HelpCircle className="h-3.5 w-3.5" />
                          Answer
                        </div>
                        <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        }

        return (
          <div
            key={item.question}
            className={`rounded-2xl border transition-colors duration-200 bg-white ${
              isOpen
                ? 'border-brand-royal shadow-soft'
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
            >
              <span className="font-heading font-bold text-base sm:text-lg text-brand-deep">
                {item.question}
              </span>
              <span
                className={`shrink-0 h-8 w-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isOpen
                    ? 'bg-brand-amber text-brand-charcoal rotate-180'
                    : 'bg-slate-100 text-brand-deep'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
