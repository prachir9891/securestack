import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Fingerprint,
  KeyRound,
  Lock,
  Radio,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Tilt3DCard } from '../common/MotionPrimitives';

const SECURITY_MODES = {
  protected: {
    id: 'protected',
    label: 'Protection Active',
    badge: 'Encrypted & Synced',
    title: 'Active Device Protection',
    subtitle: 'IMEI verified • Pre-due reminder schedule active',
    statusPill: 'Full Access Enabled',
    nodes: [
      { label: 'IMEI Binding', value: 'Verified', icon: Smartphone },
      { label: 'Digital Key', value: 'Encrypted', icon: KeyRound },
      { label: 'Access Control', value: 'Role-Scoped', icon: Fingerprint },
      { label: 'Policy Sync', value: 'Live Telemetry', icon: Radio },
    ],
  },
  enforced: {
    id: 'enforced',
    label: 'Policy Enforcement',
    badge: 'Policy Triggered',
    title: 'Authorized Restriction Guard',
    subtitle: 'Grace elapsed • Emergency dialer & payment portal open',
    statusPill: 'Pay to Restore Access',
    nodes: [
      { label: 'IMEI Binding', value: 'Locked Policy', icon: Lock },
      { label: 'Digital Key', value: 'Audit Logged', icon: KeyRound },
      { label: 'Emergency Calls', value: 'Preserved', icon: ShieldCheck },
      { label: 'Instant Unlock', value: 'On Settlement', icon: CheckCircle2 },
    ],
  },
};

export default function HeroSecurityAnimation() {
  const [mode, setMode] = useState('protected');
  const outerRingRef = useRef(null);
  const innerRingRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const ctx = gsap.context(() => {
      if (outerRingRef.current) {
        gsap.to(outerRingRef.current, {
          rotation: 360,
          transformOrigin: '50% 50%',
          duration: 32,
          repeat: -1,
          ease: 'none',
        });
      }
      if (innerRingRef.current) {
        gsap.to(innerRingRef.current, {
          rotation: -360,
          transformOrigin: '50% 50%',
          duration: 22,
          repeat: -1,
          ease: 'none',
        });
      }
    });
    return () => ctx.revert();
  }, [reduceMotion]);

  const current = SECURITY_MODES[mode];
  const isProtected = mode === 'protected';

  return (
    <div className="relative mx-auto w-full max-w-lg flex flex-col items-center">
      <Tilt3DCard maxTilt={4} className="w-full">
        <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-gradient-to-br from-[#0B2C53]/90 via-[#082242]/95 to-[#071E3A] p-5 sm:p-7 shadow-elevated backdrop-blur-md">
          {/* Subtle grid background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'radial-gradient(rgba(56, 189, 248, 0.35) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-2 pb-4 border-b border-white/10">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-300">
              <span
                className={`h-2 w-2 rounded-full animate-pulse ${
                  isProtected ? 'bg-emerald-400' : 'bg-brand-amber'
                }`}
              />
              Security Vault Engine
            </span>
            <span
              className={`rounded-full px-3 py-0.5 text-[11px] font-bold border ${
                isProtected
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35'
                  : 'bg-brand-amber/15 text-brand-amber border-brand-amber/40'
              }`}
            >
              {current.badge}
            </span>
          </div>

          {/* Central Animated Security Shield + Radar Rings + Laser Scan */}
          <div className="relative z-10 my-6 flex flex-col items-center justify-center">
            <div className="relative h-48 w-48 sm:h-52 sm:w-52 flex items-center justify-center">
              {/* Pulsing Core Glow */}
              <motion.div
                animate={
                  reduceMotion
                    ? {}
                    : { scale: [1, 1.15, 1], opacity: [0.28, 0.55, 0.28] }
                }
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className={`absolute inset-6 rounded-full blur-2xl ${
                  isProtected ? 'bg-sky-400' : 'bg-brand-amber'
                }`}
              />

              {/* Concentric Rotating Radar SVG */}
              <svg
                viewBox="0 0 220 220"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <g ref={outerRingRef}>
                  <circle
                    cx="110"
                    cy="110"
                    r="102"
                    fill="none"
                    stroke="rgba(56, 189, 248, 0.28)"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                  />
                  <circle cx="110" cy="8" r="4" fill="#80C327" />
                  <circle cx="212" cy="110" r="3.5" fill="#38BDF8" />
                </g>

                <g ref={innerRingRef}>
                  <circle
                    cx="110"
                    cy="110"
                    r="80"
                    fill="none"
                    stroke={
                      isProtected
                        ? 'rgba(16, 185, 129, 0.35)'
                        : 'rgba(128, 195, 39, 0.4)'
                    }
                    strokeWidth="1.5"
                    strokeDasharray="14 6"
                  />
                  <circle cx="110" cy="30" r="3" fill="#FFFFFF" />
                </g>
              </svg>

              {/* Hexagonal Security Shield Core */}
              <div className="relative z-10 h-28 w-28 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-lg" aria-hidden="true">
                  <defs>
                    <linearGradient id="secShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#58A7E6" />
                      <stop offset="100%" stopColor="#071E3A" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="50,4 90,27 90,73 50,96 10,73 10,27"
                    fill="url(#secShieldGrad)"
                    stroke={isProtected ? '#38BDF8' : '#80C327'}
                    strokeWidth="2.5"
                  />
                </svg>

                {/* Center Animated Icon */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={mode}
                    initial={reduceMotion ? { opacity: 1 } : { scale: 0.75, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={reduceMotion ? { opacity: 1 } : { scale: 0.75, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    {isProtected ? (
                      <ShieldCheck className="h-11 w-11 text-emerald-400" />
                    ) : (
                      <Lock className="h-10 w-10 text-brand-amber" />
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Vertical Security Scan Line */}
                {!reduceMotion && (
                  <motion.div
                    animate={{ y: [-38, 38, -38] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                    aria-hidden="true"
                    className={`absolute left-4 right-4 h-0.5 rounded-full blur-[0.5px] ${
                      isProtected
                        ? 'bg-gradient-to-r from-transparent via-sky-300 to-transparent'
                        : 'bg-gradient-to-r from-transparent via-brand-amber to-transparent'
                    }`}
                  />
                )}
              </div>
            </div>

            {/* Mode Status Headline */}
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="mt-3 text-center space-y-1"
              >
                <div className="font-heading text-lg sm:text-xl font-extrabold text-white">
                  {current.title}
                </div>
                <p className="text-xs text-slate-300">{current.subtitle}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* 4 Contained Security Telemetry Grid Cards */}
          <div className="relative z-10 grid grid-cols-2 gap-2.5">
            {current.nodes.map((node, idx) => {
              const NodeIcon = node.icon;
              return (
                <motion.div
                  key={`${mode}-${node.label}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 flex items-center gap-2.5"
                >
                  <div className="h-8 w-8 rounded-xl bg-[#071E3A] border border-white/15 flex items-center justify-center shrink-0">
                    <NodeIcon
                      className={`h-4 w-4 ${
                        isProtected ? 'text-sky-300' : 'text-brand-amber'
                      }`}
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 truncate">
                      {node.label}
                    </div>
                    <div className="text-xs font-bold text-white truncate">{node.value}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Tilt3DCard>

      {/* Pill-Shaped Segmented Mode Switcher */}
      <div
        className="relative mt-5 inline-flex rounded-full border border-white/20 bg-brand-deep/85 p-1 shadow-soft"
        role="tablist"
        aria-label="Security animation state toggle"
      >
        {[
          { id: 'protected', label: 'Protection Active' },
          { id: 'enforced', label: 'Policy Enforcement' },
        ].map((opt) => {
          const isActive = mode === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setMode(opt.id)}
              className={`relative z-10 rounded-full px-5 py-2 text-xs sm:text-sm font-bold transition-colors duration-200 ${
                isActive ? 'text-brand-charcoal' : 'text-slate-200 hover:text-white'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="hero-security-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-brand-amber -z-10 shadow-sm"
                />
              )}
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
