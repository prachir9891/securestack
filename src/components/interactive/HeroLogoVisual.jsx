import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { LockKeyhole, Settings2, Sparkles } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brand';

const PILLARS = [
  {
    id: 'protect',
    label: 'Protect',
    color: 'navy',
    part: 'top',
    icon: LockKeyhole,
    caption: 'Consented EMI device policies with verified lock & unlock audit trails.',
  },
  {
    id: 'manage',
    label: 'Manage',
    color: 'sky',
    part: 'middle',
    icon: Settings2,
    caption: 'Coordinate digital activation keys, retail stores, and repayment schedules.',
  },
  {
    id: 'simplify',
    label: 'Simplify',
    color: 'lime',
    part: 'bottom',
    icon: Sparkles,
    caption: 'Automated pre-due reminders and instant access restoration upon payment.',
  },
];

export default function HeroLogoVisual() {
  const [activeIndex, setActiveIndex] = useState(0);
  const emblemRef = useRef(null);
  const ringRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !emblemRef.current || !ringRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(emblemRef.current, {
        y: -4,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(ringRef.current, {
        rotation: 360,
        transformOrigin: '50% 50%',
        duration: 30,
        repeat: -1,
        ease: 'none',
      });
    });
    return () => ctx.revert();
  }, [reduceMotion]);

  const active = PILLARS[activeIndex];
  const ActiveIcon = active.icon;
  const isDefaultName = BRAND_CONFIG.BRAND_NAME === 'SecureStack';

  return (
    <div className="relative mx-auto w-full max-w-md">
      {/* Soft Logo-Toned Glow */}
      <div className="pointer-events-none absolute -top-6 -right-6 h-44 w-44 rounded-full bg-brand-sky/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-6 -left-6 h-44 w-44 rounded-full bg-brand-lime/15 blur-3xl" />

      <div className="relative rounded-3xl border border-brand-sky-border bg-brand-navy-card/95 backdrop-blur-md p-6 sm:p-7 shadow-elevated text-center space-y-5">
        {/* Compact Animated Hexagonal Logo */}
        <div className="relative mx-auto h-36 w-36 flex items-center justify-center">
          <svg
            viewBox="0 0 160 160"
            className="h-full w-full"
            aria-label={`${BRAND_CONFIG.BRAND_NAME} animated emblem`}
          >
            {/* Subtle rotating orbital ring */}
            <g ref={ringRef}>
              <circle
                cx="80"
                cy="80"
                r="68"
                fill="none"
                stroke="rgba(88, 167, 230, 0.35)"
                strokeWidth="1.5"
                strokeDasharray="5 5"
              />
              <circle cx="80" cy="12" r="3.2" fill="#80C327" />
              <circle cx="148" cy="80" r="3.2" fill="#58A7E6" />
              <circle cx="80" cy="148" r="3.2" fill="#FFFFFF" />
            </g>

            {/* Interlocking SecureStack Hexagon Mark (High-contrast white top fold on dark card) */}
            <g ref={emblemRef} transform="translate(32, 32) scale(1.5)">
              <motion.path
                d="M32 5L53 17.2V28.4L43.5 22.9V20.5L32 13.8L18.5 21.6V32.8L11 28.4V17.2L32 5Z"
                fill="#FFFFFF"
                animate={{ opacity: active.part === 'top' ? 1 : 0.85 }}
                transition={{ duration: 0.3 }}
              />
              <motion.path
                d="M32 13.8L48.5 23.3L43.5 28.4L32 21.7V13.8Z"
                fill="#58A7E6"
                animate={{ opacity: active.part === 'middle' ? 1 : 0.9 }}
                transition={{ duration: 0.3 }}
              />
              <motion.path
                d="M32 59L11 46.8V35.6L20.5 41.1V43.5L32 50.2L45.5 42.4V31.2L53 35.6V46.8L32 59Z"
                fill="#80C327"
                animate={{ opacity: active.part === 'bottom' ? 1 : 0.88 }}
                transition={{ duration: 0.3 }}
              />
              <motion.g
                animate={reduceMotion ? {} : { scale: [1, 1.07, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '32px 33px' }}
              >
                <circle cx="32" cy="29.5" r="3.9" fill="#FFFFFF" />
                <path d="M29.6 32.5H34.4L35.6 39.8H28.4L29.6 32.5Z" fill="#FFFFFF" />
              </motion.g>
            </g>
          </svg>
        </div>

        {/* Wordmark */}
        <div>
          <div className="font-heading text-2xl font-extrabold tracking-tight">
            {isDefaultName ? (
              <>
                <span className="text-white">{BRAND_CONFIG.BRAND_PREFIX}</span>
                <span className="text-brand-lime">{BRAND_CONFIG.BRAND_SUFFIX}</span>
              </>
            ) : (
              <span className="text-white">{BRAND_CONFIG.BRAND_NAME}</span>
            )}
          </div>
          <div className="mt-1 text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5">
            <span>Protect</span>
            <span className="h-1 w-1 rounded-full bg-brand-lime" />
            <span>Manage</span>
            <span className="h-1 w-1 rounded-full bg-brand-lime" />
            <span>Simplify</span>
          </div>
        </div>

        {/* Interactive 3-Pillar Pills */}
        <div className="flex items-center justify-center gap-1.5 rounded-full border border-surface-border bg-surface-canvas p-1">
          {PILLARS.map((pillar, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex-1 rounded-full px-3 py-1.5 text-xs font-bold transition-all duration-200 ${
                  isSelected
                    ? pillar.color === 'lime'
                      ? 'bg-brand-lime text-brand-navy-dark shadow-sm'
                      : pillar.color === 'sky'
                      ? 'bg-brand-sky text-brand-navy-dark shadow-sm'
                      : 'bg-white text-brand-navy-dark shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {pillar.label}
              </button>
            );
          })}
        </div>

        {/* Concise Active Pillar Caption */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="rounded-2xl bg-brand-navy-inset/80 border border-surface-border px-4 py-3 text-xs text-slate-200 flex items-start gap-2.5 text-left min-h-[60px]"
          >
            <ActiveIcon
              className={`h-4 w-4 shrink-0 mt-0.5 ${
                active.color === 'lime'
                  ? 'text-brand-lime'
                  : active.color === 'sky'
                  ? 'text-brand-sky'
                  : 'text-white'
              }`}
            />
            <span className="leading-relaxed">{active.caption}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
