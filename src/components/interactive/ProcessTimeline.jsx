import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { TIMELINE_STAGES } from '../../data/homeData';

export default function ProcessTimeline() {
  const [activeStep, setActiveStep] = useState(0);
  const progressBarRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const stages = TIMELINE_STAGES.stages;

  useEffect(() => {
    const pct = ((activeStep + 1) / stages.length) * 100;
    if (reduceMotion || !progressBarRef.current) {
      if (progressBarRef.current) progressBarRef.current.style.width = `${pct}%`;
      return;
    }
    gsap.to(progressBarRef.current, {
      width: `${pct}%`,
      duration: 0.45,
      ease: 'power2.out',
    });
  }, [activeStep, stages.length, reduceMotion]);

  const current = stages[activeStep];

  return (
    <div className="rounded-3xl border border-surface-border bg-brand-navy-card p-6 sm:p-10 shadow-soft">
      {/* Connected Progress Track */}
      <div className="relative mb-8">
        <div className="h-2 w-full rounded-full bg-surface-canvas overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full rounded-full bg-gradient-to-r from-brand-sky via-brand-lime to-brand-lime"
            style={{ width: '20%' }}
          />
        </div>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {stages.map((stage, idx) => {
            const isCurrent = idx === activeStep;
            const isCompleted = idx < activeStep;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                  isCurrent
                    ? 'border-brand-lime bg-brand-navy-inset text-white shadow-soft'
                    : isCompleted
                    ? 'border-brand-lime-border bg-brand-lime-soft text-white'
                    : 'border-surface-border bg-surface-canvas/70 text-slate-300 hover:border-brand-sky'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-extrabold ${
                      isCurrent ? 'text-brand-lime' : 'text-brand-sky'
                    }`}
                  >
                    STEP {stage.step}
                  </span>
                  {isCompleted && <CheckCircle2 className="h-4 w-4 text-brand-lime" />}
                </div>
                <div className="mt-1.5 font-heading text-xs sm:text-sm font-bold line-clamp-2 text-white">
                  {stage.title}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Details */}
      <div className="rounded-2xl border border-brand-sky-border bg-surface-canvas p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-block rounded-full bg-brand-sky-soft border border-brand-sky-border px-3 py-1 text-xs font-bold text-brand-sky">
                Stage {current.step} of 05
              </span>
              <h3 className="font-heading text-2xl font-extrabold text-white">
                {current.title}
              </h3>
              <p className="text-base text-slate-300 leading-relaxed">{current.description}</p>
              <p className="text-sm font-medium text-slate-200 flex items-center gap-2 pt-1">
                <span className="h-2 w-2 rounded-full bg-brand-lime shrink-0" />
                {current.detail}
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-brand-navy-card px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-40 hover:bg-brand-navy-inset transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={() => setActiveStep((s) => (s + 1) % stages.length)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-brand-lime px-4 py-2.5 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
              >
                {activeStep === stages.length - 1 ? 'Restart' : 'Next Stage'}
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
