import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LockKeyhole, Settings2, Sparkles } from 'lucide-react';
import { BRAND_NAME } from '../../config/brand';

const PILLARS = [
  {
    id: 'protect',
    label: 'Protect',
    color: 'navy',
    badge: '01 • Device & Portfolio Protection',
    headline: 'Safeguard Financed Handsets with Consented Policies',
    summary:
      'Bind eligible smartphones to agreed installment schedules with transparent customer disclosures, role-scoped permissions, and verifiable lock/unlock logs.',
    icon: LockKeyhole,
    partActive: 'top',
  },
  {
    id: 'manage',
    label: 'Manage',
    color: 'sky',
    badge: '02 • Network & Key Coordination',
    headline: 'Coordinate Distributors, Retailers & Lenders in Real Time',
    summary:
      'Distribute digital activation keys across territories, track active EMI calendars, and keep every retail counter synchronized inside one central workspace.',
    icon: Settings2,
    partActive: 'middle',
  },
  {
    id: 'simplify',
    label: 'Simplify',
    color: 'lime',
    badge: '03 • Everyday Store & Borrower Flow',
    headline: 'Replace Manual Follow-Ups with Automated Clarity',
    summary:
      'Automate pre-due payment reminders, verify installment receipts quickly, and restore full device access smoothly—right through payoff release.',
    icon: Sparkles,
    partActive: 'bottom',
  },
];

export default function LogoPillarShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const logoGroupRef = useRef(null);
  const ringRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !logoGroupRef.current || !ringRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(logoGroupRef.current, {
        y: -6,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(ringRef.current, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 24,
        repeat: -1,
        ease: 'none',
      });
    });
    return () => ctx.revert();
  }, [reduceMotion]);

  const active = PILLARS[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-brand-sky-border bg-white p-6 sm:p-10 shadow-elevated">
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-sky/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand-lime/15 blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Animated SecureStack Hexagon Keyhole Emblem */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative flex items-center justify-center h-60 w-60 sm:h-64 sm:w-64">
            {/* Pulsing concentric halo */}
            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : { scale: [1, 1.08, 1], opacity: [0.35, 0.7, 0.35] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className={`absolute inset-4 rounded-full blur-xl ${
                active.color === 'lime'
                  ? 'bg-brand-lime/30'
                  : active.color === 'sky'
                  ? 'bg-brand-sky/30'
                  : 'bg-brand-navy/20'
              }`}
            />

            <svg
              viewBox="0 0 200 200"
              className="relative z-10 h-full w-full drop-shadow-md"
              aria-label={`${BRAND_NAME} animated emblem`}
            >
              {/* Rotating dashed orbital ring */}
              <g ref={ringRef}>
                <circle
                  cx="100"
                  cy="100"
                  r="86"
                  fill="none"
                  stroke="#C4E1F9"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />
                <circle cx="100" cy="14" r="4" fill="#80C327" />
                <circle cx="186" cy="100" r="4" fill="#58A7E6" />
                <circle cx="100" cy="186" r="4" fill="#0B2C53" />
              </g>

              {/* Floating interlocking SecureStack Logo Geometry */}
              <g ref={logoGroupRef} transform="translate(36, 36) scale(2)">
                {/* Upper-left Navy Fold (Protect) */}
                <motion.path
                  d="M32 5L53 17.2V28.4L43.5 22.9V20.5L32 13.8L18.5 21.6V32.8L11 28.4V17.2L32 5Z"
                  fill="#0B2C53"
                  animate={{
                    scale: active.partActive === 'top' ? 1.04 : 1,
                    opacity: active.partActive === 'top' ? 1 : 0.88,
                  }}
                  transition={{ duration: 0.35 }}
                />

                {/* Sky Blue Fold Accent (Manage) */}
                <motion.path
                  d="M32 13.8L48.5 23.3L43.5 28.4L32 21.7V13.8Z"
                  fill="#58A7E6"
                  animate={{
                    scale: active.partActive === 'middle' ? 1.07 : 1,
                    opacity: active.partActive === 'middle' ? 1 : 0.9,
                  }}
                  transition={{ duration: 0.35 }}
                />

                {/* Lower-right Lime Fold (Simplify) */}
                <motion.path
                  d="M32 59L11 46.8V35.6L20.5 41.1V43.5L32 50.2L45.5 42.4V31.2L53 35.6V46.8L32 59Z"
                  fill="#80C327"
                  animate={{
                    scale: active.partActive === 'bottom' ? 1.04 : 1,
                    opacity: active.partActive === 'bottom' ? 1 : 0.88,
                  }}
                  transition={{ duration: 0.35 }}
                />

                {/* Center Keyhole with rhythmic security pulse */}
                <motion.g
                  animate={
                    reduceMotion ? {} : { scale: [1, 1.07, 1] }
                  }
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: '32px 33px' }}
                >
                  <circle cx="32" cy="29.5" r="3.9" fill="#0B2C53" />
                  <path d="M29.6 32.5H34.4L35.6 39.8H28.4L29.6 32.5Z" fill="#0B2C53" />
                </motion.g>
              </g>
            </svg>
          </div>

          {/* Interactive Tagline Pills */}
          <div className="mt-2 flex items-center gap-2 rounded-full border border-surface-border bg-surface-canvas p-1.5">
            {PILLARS.map((pillar, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-300 ${
                    isSelected
                      ? pillar.color === 'lime'
                        ? 'bg-brand-lime text-brand-navy shadow-sm'
                        : pillar.color === 'sky'
                        ? 'bg-brand-sky text-white shadow-sm'
                        : 'bg-brand-navy text-white shadow-sm'
                      : 'text-slate-600 hover:text-brand-navy'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isSelected ? 'bg-white' : 'bg-brand-lime'
                    }`}
                  />
                  {pillar.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Pillar Narrative */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28 }}
              className="space-y-4"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-brand-sky-border bg-brand-sky-soft px-3.5 py-1 text-xs font-bold text-brand-navy">
                <ActiveIcon className="h-3.5 w-3.5 text-brand-sky" />
                {active.badge}
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy leading-snug">
                {active.headline}
              </h3>

              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {active.summary}
              </p>

              <div className="pt-2 grid grid-cols-3 gap-3">
                {PILLARS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-2xl border p-3 text-left transition-all duration-300 ${
                      idx === activeIndex
                        ? 'border-brand-navy bg-surface-canvas shadow-sm'
                        : 'border-surface-border bg-white opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      0{idx + 1}
                    </div>
                    <div className="font-heading text-sm font-extrabold text-brand-navy mt-0.5">
                      {p.label}
                    </div>
                    <div
                      className={`mt-2 h-1 rounded-full transition-all duration-300 ${
                        idx === activeIndex
                          ? p.color === 'lime'
                            ? 'bg-brand-lime w-full'
                            : p.color === 'sky'
                            ? 'bg-brand-sky w-full'
                            : 'bg-brand-navy w-full'
                          : 'bg-slate-200 w-1/2'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
