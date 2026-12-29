import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  BellRing,
  CheckCircle2,
  Lock,
  RefreshCw,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { HERO_CONTENT } from '../../data/homeData';
import { BRAND_NAME } from '../../config/brand';
import { Tilt3DCard } from '../common/MotionPrimitives';

const TONE_MAP = {
  sky: {
    pill: 'bg-brand-sky-soft text-brand-navy border-brand-sky-border',
    iconBg: 'bg-brand-sky text-white',
    ring: 'ring-brand-sky/25',
    statusBar: 'bg-brand-sky',
    Icon: BellRing,
  },
  amber: {
    pill: 'bg-amber-50 text-amber-900 border-amber-200',
    iconBg: 'bg-amber-500 text-white',
    ring: 'ring-amber-400/25',
    statusBar: 'bg-amber-500',
    Icon: Lock,
  },
  navy: {
    pill: 'bg-slate-100 text-brand-navy border-slate-300',
    iconBg: 'bg-brand-navy text-white',
    ring: 'ring-brand-navy/20',
    statusBar: 'bg-brand-navy',
    Icon: RefreshCw,
  },
  lime: {
    pill: 'bg-brand-lime-soft text-brand-navy border-brand-lime-border',
    iconBg: 'bg-brand-lime text-brand-navy',
    ring: 'ring-brand-lime/35',
    statusBar: 'bg-brand-lime',
    Icon: Unlock,
  },
};

export default function HeroDevice3D() {
  const stages = HERO_CONTENT.demoStages;
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  const current = stages[activeIndex];
  const tone = TONE_MAP[current.tone] || TONE_MAP.sky;
  const StageIcon = tone.Icon;

  return (
    <div className="relative mx-auto w-full max-w-lg">
      {/* Subtle Brand Accent Glow */}
      <div className="pointer-events-none absolute -top-8 -right-8 h-56 w-56 rounded-full bg-brand-sky/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 -left-8 h-56 w-56 rounded-full bg-brand-lime/15 blur-3xl" />

      {/* Clean 3D Tilt Device Card */}
      <Tilt3DCard maxTilt={4}>
        <div className="relative rounded-3xl border border-brand-sky-border/80 bg-white/95 backdrop-blur-md p-6 sm:p-7 shadow-elevated">
          {/* Simulated Smartphone Frame */}
          <div className="mx-auto max-w-[315px] rounded-[2.2rem] border-[6px] border-brand-navy bg-surface-canvas p-3 shadow-elevated">
            {/* Notch */}
            <div className="mx-auto mb-3 h-4 w-24 rounded-full bg-brand-navy flex items-center justify-center">
              <div className="h-1.5 w-8 rounded-full bg-slate-700" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
                className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-4 min-h-[290px] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      {BRAND_NAME} MDM
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${tone.pill}`}
                    >
                      {current.statusBadge}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <div
                      className={`h-11 w-11 rounded-2xl flex items-center justify-center shadow-sm ${tone.iconBg} ring-4 ${tone.ring}`}
                    >
                      <StageIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-base font-extrabold text-brand-navy leading-snug">
                        {current.screenTitle}
                      </h3>
                      <p className="text-xs text-slate-500">{current.installmentLabel}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-slate-600 leading-relaxed">
                    {current.screenSubtitle}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <div className="rounded-xl bg-surface-canvas border border-slate-200/70 p-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-500">Schedule Status</span>
                      <span className="font-bold text-brand-navy">{current.dueDate}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-500">Device Policy</span>
                      <span className="font-bold text-brand-navy">{current.lockState}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2 rounded-xl bg-brand-sky-soft/60 p-2.5 text-[11px] text-brand-navy">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-brand-lime-dark mt-0.5" />
                    <span>{current.actionHint}</span>
                  </div>

                  <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${tone.statusBar}`}
                      style={{ width: `${((activeIndex + 1) / stages.length) * 100}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Clean Stage Selector Pills */}
          <div
            className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2"
            role="tablist"
            aria-label="Device workflow stages"
          >
            {stages.map((stage, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-all duration-200 ${
                    active
                      ? 'border-brand-navy bg-brand-navy text-white shadow-soft'
                      : 'border-surface-border bg-surface-canvas text-slate-600 hover:border-brand-sky hover:text-brand-navy'
                  }`}
                >
                  <span
                    className={`block text-[10px] ${
                      active ? 'text-brand-lime' : 'text-slate-400'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="line-clamp-1">{stage.label}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom Status Footer */}
          <div className="mt-3 flex items-center justify-between px-1 text-[11px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1.5 text-brand-navy font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5 text-brand-lime-dark" />
              {current.label}
            </span>
            <span>Illustrative Interface</span>
          </div>
        </div>
      </Tilt3DCard>
    </div>
  );
}
