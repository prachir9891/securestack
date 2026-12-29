import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BellRing,
  Building2,
  CheckCircle2,
  KeyRound,
  Landmark,
  Lock,
  MessageSquare,
  Phone,
  ShieldCheck,
  Smartphone,
  Store,
  Unlock,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import FaqAccordion from '../components/common/FaqAccordion';
import CtaBanner from '../components/common/CtaBanner';
import HeroSecurityAnimation from '../components/interactive/HeroSecurityAnimation';
import {
  AnimatedHeroWave,
  Reveal,
  StaggerGrid,
  StaggerItem,
  Tilt3DCard,
} from '../components/common/MotionPrimitives';
import { BRAND_CONFIG, BRAND_NAME } from '../config/brand';

const LOCKER_STATES = [
  {
    id: 'notice',
    label: 'Pre-Due Notice',
    status: 'Reminder Active',
    access: 'Unrestricted',
    detail: 'Polite schedule alert informs customer ahead of due date.',
  },
  {
    id: 'lock',
    label: 'Policy Lock',
    status: 'Overdue Policy Active',
    access: 'Payment & Emergency Only',
    detail: 'Consented restriction displays balance and merchant support info.',
  },
  {
    id: 'unlock',
    label: 'Instant Unlock',
    status: 'Settlement Verified',
    access: 'Full Access Restored',
    detail: 'Unlock command dispatches right after payment verification.',
  },
];

const KEY_BATCHES = [
  { id: 'metro', store: 'Metro Mobile Hub', keys: 25, poolRemaining: 425, log: 'Batch #KY-902 Dispatched' },
  { id: 'city', store: 'City Telecom Point', keys: 50, poolRemaining: 400, log: 'Batch #KY-903 Dispatched' },
  { id: 'apex', store: 'Apex Phone Store', keys: 100, poolRemaining: 350, log: 'Batch #KY-904 Dispatched' },
];

const REMINDER_TIMELINE = [
  { id: 't3', step: '-3 Days', title: 'Advance Reminder', msg: 'Friendly notification sent to device 3 days before due date.' },
  { id: 't0', step: 'Due Date', title: 'Due-Date Prompt', msg: 'Clear installment summary with UPI and store payment options.' },
  { id: 't2', step: '+2 Days', title: 'Grace Window Notice', msg: 'Final reminder before agreed policy restriction applies.' },
  { id: 'paid', step: 'Cleared', title: 'Receipt Confirmed', msg: 'Installment logged and next monthly cycle scheduled.' },
];

const PORTFOLIO_VIEWS = [
  {
    id: 'fleet',
    label: 'Active Fleet',
    count: '1,284 Devices',
    metric: '94% On-Time Sync',
    tag: 'Healthy Portfolio',
    bars: [52, 68, 74, 86, 94],
  },
  {
    id: 'overdue',
    label: 'Overdue Queue',
    count: '29 Devices',
    metric: 'Policy Notified',
    tag: 'Follow-Up Active',
    bars: [38, 30, 24, 29, 18],
  },
  {
    id: 'closed',
    label: 'Closed Plans',
    count: '412 Devices',
    metric: 'Policies Released',
    tag: 'Completed EMIs',
    bars: [44, 58, 70, 82, 96],
  },
];

const FOUR_STEPS = [
  {
    num: '1',
    title: 'Configure Partner Network',
    desc: 'Set up distributor territories, retail store accounts, and role-based team permissions.',
    outcome: 'Scoped portals ensure distributors manage territories while each store accesses only its own customers.',
  },
  {
    num: '2',
    title: 'Assign Digital Activation Keys',
    desc: 'Allocate traceable activation keys from distributor inventory to approved retail counters.',
    outcome: 'Real-time key transfers replace manual spreadsheets with instant balance alerts and audit logs.',
  },
  {
    num: '3',
    title: 'Enroll Financed Smartphone',
    desc: 'Register the consented Android device at checkout with IMEI binding and EMI schedule.',
    outcome: 'Guided counter setup binds IMEI details, customer disclosure, and due dates within minutes.',
  },
  {
    num: '4',
    title: 'Monitor, Remind & Restore Access',
    desc: 'Send automated payment alerts, enforce agreed policies, and unlock promptly upon settlement.',
    outcome: 'Verified installment settlements trigger immediate access restoration until final EMI completion.',
  },
];

const HOME_FAQS = [
  {
    question: `How does ${BRAND_NAME} enroll a financed smartphone at checkout?`,
    answer:
      'At point of sale, an authorized retailer uses one digital activation key to bind the consented Android smartphone IMEI, record customer acknowledgment, and save the agreed EMI schedule.',
  },
  {
    question: 'What are digital activation keys and how are they distributed?',
    answer:
      'Digital activation keys are software credentials allocated to distributors and transferred to retail counters in real time. Every transfer and activation is logged in an auditable key ledger.',
  },
  {
    question: 'Are buyers notified before any device restriction applies?',
    answer:
      'Yes. Automated payment reminders notify buyers ahead of scheduled due dates and during the configured grace window before any authorized policy restriction triggers.',
  },
  {
    question: 'Does the device preserve emergency calling during restricted mode?',
    answer:
      'Yes. Even when an agreed overdue policy is active, emergency calling and merchant payment/support contact options remain accessible on the screen.',
  },
  {
    question: 'How quickly does device access restore after payment verification?',
    answer:
      'As soon as the retailer or finance partner records and verifies the installment settlement in the workspace, the unlock policy updates the device promptly.',
  },
  {
    question: 'Can we launch the platform under our own brand name and logo?',
    answer:
      'Yes. We offer custom branding and white-label deployment options tailored to distributors, retail chains, and lending partners.',
  },
  {
    question: 'What happens once the customer completes their final EMI?',
    answer:
      'Upon final installment confirmation, authorized operators mark the financing plan complete and cleanly release device management controls.',
  },
];

export default function HomePage() {
  const reduceMotion = useReducedMotion();

  const [lockerIdx, setLockerIdx] = useState(0);
  const [keyBatchIdx, setKeyBatchIdx] = useState(0);
  const [reminderIdx, setReminderIdx] = useState(0);
  const [portfolioIdx, setPortfolioIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const activeLocker = LOCKER_STATES[lockerIdx];
  const activeKeyBatch = KEY_BATCHES[keyBatchIdx];
  const activeReminder = REMINDER_TIMELINE[reminderIdx];
  const activePortfolio = PORTFOLIO_VIEWS[portfolioIdx];

  return (
    <>
      <PageMeta
        title="Smartphone Financing, EMI Locker & Mobile Device Management"
        description={`${BRAND_NAME} unifies EMI management software, digital activation keys, automated payment reminders, and authorized mobile device management for distributors, retailers, and lenders.`}
      />

      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-hero-gradient text-white pt-14 pb-20 sm:pt-20 sm:pb-28">
        {/* Ambient floating glow orbs */}
        <motion.div
          animate={reduceMotion ? {} : { scale: [1, 1.08, 1], opacity: [0.18, 0.28, 0.18] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-brand-sky blur-3xl"
        />
        <motion.div
          animate={reduceMotion ? {} : { scale: [1, 1.1, 1], opacity: [0.14, 0.22, 0.14] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -bottom-24 left-1/4 h-80 w-80 rounded-full bg-brand-amber blur-3xl"
        />

        {/* Bottom-right decorative curved amber/blue wave swoosh */}
        <motion.svg
          viewBox="0 0 700 260"
          animate={reduceMotion ? {} : { y: [0, -6, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute right-0 bottom-0 h-56 w-[640px] opacity-25"
          aria-hidden="true"
        >
          <path d="M700 260 H80 C250 180, 470 140, 700 20 Z" fill="#0A4DA2" />
          <path d="M700 260 H260 C390 205, 540 175, 700 95 Z" fill="#FF9E00" />
        </motion.svg>

        <div className="relative z-10 site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column with Staggered Entrance */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-amber backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-brand-amber animate-pulse" />
                  {BRAND_NAME} • Smartphone Financing Platform
                </span>
              </motion.div>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.08 }}
                className="font-heading text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white leading-[1.08]"
              >
                Turn Smartphone Financing into Dependable Growth
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.16 }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
              >
                Connect digital activation keys, automated EMI reminders, and authorized mobile
                device controls in one platform built for retailers, distributors, and lenders.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="flex flex-wrap items-center gap-5 pt-2"
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-brand-amber px-7 py-3.5 text-sm sm:text-base font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4 transition-transform group-hover:rotate-12" />
                  Contact Us
                </Link>

                <a
                  href="#how-it-works"
                  className="text-sm sm:text-base font-semibold text-white underline underline-offset-4 decoration-brand-amber hover:text-brand-amber transition-colors"
                >
                  See how it works
                </a>
              </motion.div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.34 }}
                className="pt-4 flex flex-wrap gap-4 border-t border-white/15 text-xs font-semibold text-slate-200"
              >
                {['Zero-Touch Enrollment', 'Real-Time Key Ledger', 'Automated EMI Alerts'].map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-brand-amber shrink-0" />
                    {tag}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Interactive Security Vault & Radar Shield Animation */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.15 }}
              className="lg:col-span-6"
            >
              <HeroSecurityAnimation />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SMOOTH CAPABILITY TICKER STRIP */}
      <div className="w-full overflow-hidden bg-[#030D2E] border-y border-white/10 py-3.5">
        <motion.div
          animate={reduceMotion ? {} : { x: ['0%', '-50%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max items-center gap-8 text-xs sm:text-sm font-bold tracking-wide text-slate-200 whitespace-nowrap"
        >
          {[
            'EMI Locker MDM',
            'Digital Activation Keys',
            'Automated Payment Reminders',
            'Distributor Key Pools',
            'Retailer Checkout App',
            'NBFC Portfolio Governance',
            'White-Label Ready',
            'EMI Locker MDM',
            'Digital Activation Keys',
            'Automated Payment Reminders',
            'Distributor Key Pools',
            'Retailer Checkout App',
            'NBFC Portfolio Governance',
            'White-Label Ready',
          ].map((label, idx) => (
            <span key={idx} className="inline-flex items-center gap-3">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-amber" />
              <span>{label}</span>
            </span>
          ))}
        </motion.div>
      </div>

      {/* 2. INTERACTIVE FEATURE / PRODUCT SHOWCASE (4 Stacked Blocks) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="site-container space-y-16">
          <SectionHeader
            eyebrow="Core Products"
            title="Live Interactive Simulations of Every Financing Module"
            subtitle="Test how SecureStack coordinates mobile device control, digital key allocation, customer reminders, and portfolio oversight."
          />

          {/* Product 1: Mobile EMI Locker & Policy Control */}
          <Reveal>
            <div className="group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl border border-slate-200 bg-surface-canvas p-6 sm:p-10 hover:border-brand-royal/50 hover:shadow-soft transition-all duration-300">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-royal">
                  <Lock className="h-4 w-4 text-brand-amber" /> Product 01 • EMI Locker App
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-deep">
                  Consented Mobile EMI Locker &amp; Remote Access Control
                </h3>
                <p className="text-sm sm:text-base text-slate-600">
                  Enforce agreed installment policies transparently on financed Android handsets and restore full usability within seconds of payment verification.
                </p>
                <ul className="space-y-2 text-sm font-semibold text-brand-charcoal">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> IMEI-bound enrollment with explicit buyer consent</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Emergency dialer &amp; payment helpline stay accessible</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Timestamped lock and unlock audit logs</li>
                </ul>
                <div className="pt-2">
                  <Link
                    to="/features"
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-royal transition-colors"
                  >
                    Explore Product Features <ArrowRight className="h-4 w-4 text-brand-amber transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-4">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                  <span>Remote Policy Simulator</span>
                  <span className="h-2 w-2 rounded-full bg-brand-amber animate-pulse" />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {LOCKER_STATES.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLockerIdx(idx)}
                      className={`rounded-xl px-3 py-2 text-xs font-bold border transition-all duration-200 ${
                        lockerIdx === idx
                          ? 'bg-brand-amber border-brand-amber text-brand-charcoal shadow-sm'
                          : 'bg-surface-canvas border-slate-200 text-brand-deep hover:border-brand-royal'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeLocker.id}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-2xl bg-brand-deep text-white p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-brand-amber font-bold">{activeLocker.status}</span>
                      {lockerIdx === 1 ? <Lock className="h-4 w-4 text-brand-amber" /> : <Unlock className="h-4 w-4 text-emerald-400" />}
                    </div>
                    <div className="font-heading text-lg font-extrabold">{activeLocker.access}</div>
                    <p className="text-xs text-slate-300 leading-relaxed">{activeLocker.detail}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          {/* Product 2: Digital Activation Key Vault */}
          <Reveal>
            <div className="group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl border border-slate-200 bg-surface-canvas p-6 sm:p-10 hover:border-brand-royal/50 hover:shadow-soft transition-all duration-300">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-royal">
                  <KeyRound className="h-4 w-4 text-brand-amber" /> Product 02 • Key Distribution
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-deep">
                  Instant Digital Activation Key Allocation
                </h3>
                <p className="text-sm sm:text-base text-slate-600">
                  Issue, transfer, and monitor digital activation keys across distributors and retail counters in real time without manual spreadsheets.
                </p>
                <ul className="space-y-2 text-sm font-semibold text-brand-charcoal">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Bulk distributor inventory with instant store transfers</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Configurable low-balance alerts per counter</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Complete key consumption audit trail</li>
                </ul>
                <div className="pt-2">
                  <Link
                    to="/solutions/distributors"
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-royal transition-colors"
                  >
                    View Distributor Solutions <ArrowRight className="h-4 w-4 text-brand-amber transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 lg:order-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-4">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
                  <span>Live Key Transfer Panel</span>
                  <span className="text-brand-royal font-semibold">Instant Sync</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {KEY_BATCHES.map((batch, idx) => (
                    <button
                      key={batch.id}
                      type="button"
                      onClick={() => setKeyBatchIdx(idx)}
                      className={`rounded-xl px-3 py-2 text-xs font-bold border transition-all duration-200 ${
                        keyBatchIdx === idx
                          ? 'bg-brand-deep border-brand-deep text-white shadow-sm'
                          : 'bg-surface-canvas border-slate-200 text-brand-deep hover:border-brand-royal'
                      }`}
                    >
                      +{batch.keys} Keys
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeKeyBatch.id}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-2xl border border-slate-200 bg-surface-canvas p-4 space-y-2.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Recipient Store</span>
                      <span className="font-bold text-brand-deep">{activeKeyBatch.store}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-500">Remaining Pool</span>
                      <span className="font-bold text-brand-royal">{activeKeyBatch.poolRemaining} Keys</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(activeKeyBatch.poolRemaining / 450) * 100}%` }}
                        transition={{ duration: 0.35 }}
                        className="h-full rounded-full bg-brand-royal"
                      />
                    </div>
                    <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs font-bold text-brand-deep flex items-center justify-between">
                      <span>{activeKeyBatch.log}</span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-brand-amber" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          {/* Product 3: Automated EMI Reminder Engine */}
          <Reveal>
            <div className="group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl border border-slate-200 bg-surface-canvas p-6 sm:p-10 hover:border-brand-royal/50 hover:shadow-soft transition-all duration-300">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-royal">
                  <BellRing className="h-4 w-4 text-brand-amber" /> Product 03 • Reminder Engine
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-deep">
                  Automated EMI Payment Reminder Software
                </h3>
                <p className="text-sm sm:text-base text-slate-600">
                  Keep financed smartphone buyers informed ahead of every due date so store staff spend less time on manual follow-up calls.
                </p>
                <ul className="space-y-2 text-sm font-semibold text-brand-charcoal">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Pre-due schedule notifications on the customer handset</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Clear payment instructions and merchant support details</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Consistent grace-period communication</li>
                </ul>
                <div className="pt-2">
                  <Link
                    to="/solutions/retailers"
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-royal transition-colors"
                  >
                    View Retailer Solutions <ArrowRight className="h-4 w-4 text-brand-amber transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Multi-Stage Reminder Timeline
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    animate={{ width: `${((reminderIdx + 1) / REMINDER_TIMELINE.length) * 100}%` }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-brand-royal to-brand-amber"
                  />
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {REMINDER_TIMELINE.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setReminderIdx(idx)}
                      className={`rounded-xl px-2.5 py-2 text-xs font-bold border transition-all duration-200 ${
                        reminderIdx === idx
                          ? 'bg-brand-amber border-brand-amber text-brand-charcoal shadow-sm'
                          : 'bg-surface-canvas border-slate-200 text-brand-deep hover:border-brand-royal'
                      }`}
                    >
                      {st.step}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReminder.id}
                    initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -8 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-2xl border border-slate-200 bg-surface-canvas p-5 space-y-1.5"
                  >
                    <div className="text-xs font-bold text-brand-royal">{activeReminder.step}</div>
                    <div className="font-heading text-lg font-extrabold text-brand-deep">
                      {activeReminder.title}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">{activeReminder.msg}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </Reveal>

          {/* Product 4: NBFC & Lender Portfolio Intelligence */}
          <Reveal>
            <div className="group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl border border-slate-200 bg-surface-canvas p-6 sm:p-10 hover:border-brand-royal/50 hover:shadow-soft transition-all duration-300">
              <div className="lg:col-span-6 lg:order-2 space-y-4">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-royal">
                  <Landmark className="h-4 w-4 text-brand-amber" /> Product 04 • Lending Oversight
                </span>
                <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-deep">
                  Connected Portfolio Visibility for NBFCs &amp; Lenders
                </h3>
                <p className="text-sm sm:text-base text-slate-600">
                  Standardize grace rules, monitor retail channel enrollments, and export auditable policy logs across every lending partner.
                </p>
                <ul className="space-y-2 text-sm font-semibold text-brand-charcoal">
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Uniform policy templates across dealer networks</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Real-time overdue aging and store accountability</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" /> Exportable compliance and settlement histories</li>
                </ul>
                <div className="pt-2">
                  <Link
                    to="/solutions/nbfc-lenders"
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-deep px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-royal transition-colors"
                  >
                    Explore NBFC Solutions <ArrowRight className="h-4 w-4 text-brand-amber transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 lg:order-1 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Live Portfolio Status Toggle
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {PORTFOLIO_VIEWS.map((view, idx) => (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => setPortfolioIdx(idx)}
                      className={`rounded-xl px-3 py-2 text-xs font-bold border transition-all duration-200 ${
                        portfolioIdx === idx
                          ? 'bg-brand-deep border-brand-deep text-white shadow-sm'
                          : 'bg-surface-canvas border-slate-200 text-brand-deep hover:border-brand-royal'
                      }`}
                    >
                      {view.label}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl bg-hero-gradient text-white p-5 flex items-end justify-between gap-4">
                  <div className="space-y-2">
                    <span className="inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-brand-amber">
                      {activePortfolio.tag} (Sample Data)
                    </span>
                    <div className="font-heading text-2xl font-extrabold">{activePortfolio.count}</div>
                    <div className="text-xs text-slate-200">{activePortfolio.metric}</div>
                  </div>
                  {/* Animated Sparkline Bars */}
                  <div className="flex items-end gap-1.5 h-16 shrink-0" aria-hidden="true">
                    {activePortfolio.bars.map((val, bIdx) => (
                      <motion.div
                        key={bIdx}
                        animate={{ height: `${val}%` }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className={`w-3 rounded-t-md ${
                          bIdx === activePortfolio.bars.length - 1 ? 'bg-brand-amber' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. HOW IT WORKS (4-Step Interactive Dark Cards) */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-[#030D2E] text-white border-y border-white/10 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-brand-royal/20 blur-3xl" />
        <div className="relative z-10 site-container">
          <SectionHeader
            dark
            eyebrow="How It Works"
            title="Four Steps from Counter Onboarding to Final Payoff"
            subtitle="Click or hover any step below to inspect how distributors, retailers, lenders, and buyers stay aligned."
          />

          <div className="relative mt-12">
            {/* Animated Horizontal Progress Track on Desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-1 rounded-full bg-white/10 overflow-hidden z-0"
            >
              <motion.div
                animate={{ width: `${((activeStepIdx + 1) / FOUR_STEPS.length) * 100}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-brand-royal via-brand-sky to-brand-amber"
              />
            </div>

            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {FOUR_STEPS.map((step, idx) => {
                const isSelected = activeStepIdx === idx;
                return (
                  <StaggerItem key={step.num}>
                    <Tilt3DCard maxTilt={4}>
                      <button
                        type="button"
                        onClick={() => setActiveStepIdx(idx)}
                        onMouseEnter={() => setActiveStepIdx(idx)}
                        aria-pressed={isSelected}
                        className={`group w-full h-full text-left rounded-3xl border p-6 transition-all duration-200 flex flex-col justify-between space-y-4 ${
                          isSelected
                            ? 'border-brand-amber bg-gradient-to-br from-[#0A3A82] to-[#051842] shadow-amber ring-2 ring-brand-amber/40 -translate-y-1.5'
                            : 'border-white/15 bg-gradient-to-br from-[#071D49] to-[#04112E] hover:border-brand-amber/70 hover:-translate-y-1 hover:shadow-elevated'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div
                              className={`h-11 w-11 rounded-full font-heading text-lg font-extrabold flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
                                isSelected
                                  ? 'bg-brand-amber text-brand-charcoal shadow-amber'
                                  : 'bg-white/10 text-brand-amber border border-white/15 group-hover:bg-brand-amber group-hover:text-brand-charcoal'
                              }`}
                            >
                              {step.num}
                            </div>
                            <span
                              className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                                isSelected
                                  ? 'bg-brand-amber/20 text-brand-amber border border-brand-amber/40'
                                  : 'bg-white/5 text-slate-400'
                              }`}
                            >
                              {isSelected ? 'Selected' : `Step 0${step.num}`}
                            </span>
                          </div>

                          <h3 className="font-heading text-xl font-extrabold text-white">
                            {step.title}
                          </h3>
                          <p className="text-sm text-slate-300 leading-relaxed">{step.desc}</p>
                        </div>

                        <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-bold">
                          <span className={isSelected ? 'text-brand-amber' : 'text-slate-400 group-hover:text-brand-amber'}>
                            {isSelected ? 'Active Stage' : 'Click to inspect'}
                          </span>
                          <ArrowRight
                            className={`h-3.5 w-3.5 transition-transform duration-200 ${
                              isSelected
                                ? 'text-brand-amber translate-x-1'
                                : 'text-slate-400 group-hover:text-brand-amber group-hover:translate-x-1'
                            }`}
                          />
                        </div>
                      </button>
                    </Tilt3DCard>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          {/* Interactive Selected Step Outcome Bar */}
          <AnimatePresence mode="wait">
            <motion.div
              key={FOUR_STEPS[activeStepIdx].num}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-8 rounded-2xl border border-white/15 bg-[#071D49]/90 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-elevated"
            >
              <div className="space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-amber">
                  Step 0{FOUR_STEPS[activeStepIdx].num} Detail • {FOUR_STEPS[activeStepIdx].title}
                </div>
                <p className="text-sm sm:text-base text-slate-200">
                  {FOUR_STEPS[activeStepIdx].outcome}
                </p>
              </div>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-5 py-2.5 text-xs sm:text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover shrink-0 transition-colors"
              >
                Full Workflow Guide <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </AnimatePresence>

          <p className="mt-6 text-center text-xs text-slate-400 max-w-3xl mx-auto">
            Note: Device enrollment requires explicit customer disclosure and consent at checkout.
            Software policy tools support repayment workflows without guaranteeing loan recovery.
          </p>
        </div>
      </section>

      {/* 4. ABOUT / VALUE PROPOSITION SECTION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <SectionHeader
                align="left"
                eyebrow={`About ${BRAND_NAME}`}
                title="Built for Retailers, Distributors &amp; Modern Lending Teams"
                subtitle={`${BRAND_NAME} eliminates fragmented spreadsheets and manual payment follow-ups by bringing digital key supply, point-of-sale enrollment, and transparent borrower communication into one reliable system.`}
              />

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all hover:-translate-y-0.5"
                >
                  Request a Walkthrough <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/about"
                  className="text-sm font-bold text-brand-royal underline underline-offset-4 hover:text-brand-deep"
                >
                  Read more about us
                </Link>
              </div>
            </div>

            <StaggerGrid className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Custom Development', desc: 'Tailored workflows and white-label deployment ready.' },
                { title: 'Unlimited Network Scale', desc: 'Onboard regional distributors and multi-store counters.' },
                { title: 'Multi-Tier Support', desc: 'Scoped permissions for lenders, distributors, and stores.' },
                { title: 'Secure & Auditable', desc: 'Timestamped logs for every key transfer and unlock.' },
              ].map((item) => (
                <StaggerItem key={item.title}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-surface-canvas p-5 space-y-1.5 hover:border-brand-royal hover:bg-white hover:shadow-soft transition-all duration-200">
                    <ShieldCheck className="h-5 w-5 text-brand-amber" />
                    <h3 className="font-heading text-base font-extrabold text-brand-deep">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600">{item.desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 5. CUSTOM SERVICE / WHITE-LABEL SECTION */}
      <section className="relative overflow-hidden py-16 sm:py-24 bg-hero-gradient text-white">
        <AnimatedHeroWave />
        <div className="site-container space-y-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-amber">
                White-Label &amp; Custom Services
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
                Your brand, your logo, your features.
              </h2>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Launch a dedicated EMI management portal and Android mobile app customized for your
                distribution network or lending brand with full operational control.
              </p>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <a
                  href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4" />
                  Call us ({BRAND_CONFIG.CONTACT.PHONE})
                </a>
                <a
                  href={`https://wa.me/91${BRAND_CONFIG.CONTACT.PHONE}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20 transition-all"
                >
                  <MessageSquare className="h-4 w-4 text-brand-amber" />
                  WhatsApp us
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-5">
              <motion.div
                animate={reduceMotion ? {} : { y: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md p-6 space-y-3 shadow-elevated"
              >
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-brand-amber">
                  <span>White-Label Workspace Stack</span>
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="rounded-2xl bg-brand-deep/90 border border-white/10 p-4 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Custom App Branding</span>
                    <span className="font-bold text-brand-amber">Included</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Custom Domain &amp; Portal</span>
                    <span className="font-bold text-emerald-400">Ready</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">LMS / Webhook APIs</span>
                    <span className="font-bold text-sky-300">Configurable</span>
                  </div>
                </div>
              </motion.div>
            </Reveal>
          </div>

          {/* 4-Item Clickable Service Cards */}
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Building2,
                title: 'Distributor Solutions',
                desc: 'Bulk key pools, sub-dealers, and territory visibility.',
                path: '/solutions/distributors',
              },
              {
                icon: Store,
                title: 'Retailer Solutions',
                desc: 'Fast checkout enrollment and automated EMI alerts.',
                path: '/solutions/retailers',
              },
              {
                icon: Landmark,
                title: 'NBFC & Lending Partners',
                desc: 'Portfolio oversight and uniform policy governance.',
                path: '/solutions/nbfc-lenders',
              },
              {
                icon: Smartphone,
                title: 'Mobile Application',
                desc: 'Android field app for store enrollments and unlocks.',
                path: '/mobile-app',
              },
            ].map((srv) => {
              const SrvIcon = srv.icon;
              return (
                <StaggerItem key={srv.path}>
                  <Link
                    to={srv.path}
                    className="group h-full rounded-2xl border border-white/15 bg-white/10 backdrop-blur-sm p-5 hover:bg-white/15 hover:border-brand-amber hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
                  >
                    <div>
                      <SrvIcon className="h-6 w-6 text-brand-amber transition-transform duration-200 group-hover:scale-110" />
                      <h3 className="mt-3 font-heading text-lg font-extrabold text-white">
                        {srv.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{srv.desc}</p>
                    </div>
                    <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-amber">
                      View service <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. FAQ ACCORDION SECTION */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-surface-canvas via-blue-50/40 to-white">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Editorial Support Card */}
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
              <SectionHeader
                align="left"
                eyebrow="Frequently Asked Questions"
                title="Answers About Setup, Keys &amp; Compliance"
                subtitle="Everything distributors, retailers, and lenders ask before launching."
              />

              <div className="relative overflow-hidden rounded-3xl border border-brand-royal/20 bg-hero-gradient p-6 text-white shadow-elevated space-y-4">
                <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-royal/25 blur-2xl" />
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-amber">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-amber animate-pulse" />
                  Need Detailed Guidance?
                </div>
                <h3 className="font-heading text-xl font-extrabold text-white">
                  Explore Full FAQ Directory or Talk to Our Desk
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Browse categorized questions or call our partner onboarding line for a live walkthrough.
                </p>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 pt-1">
                  <Link
                    to="/faq"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-amber px-5 py-2.5 text-xs sm:text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-colors"
                  >
                    Browse All FAQs <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 text-brand-amber" />
                    Call {BRAND_CONFIG.CONTACT.PHONE}
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Right Animated Light FAQ Cards */}
            <div className="lg:col-span-8">
              <FaqAccordion items={HOME_FAQS} showIndex />
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING CALL-TO-ACTION BANNER */}
      <CtaBanner />
    </>
  );
}
