import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Boxes,
  CheckCircle2,
  FileSpreadsheet,
  Gauge,
  Headphones,
  MapPinned,
  Store,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import {
  AnimatedHeroWave,
  PageTransition,
  StaggerGrid,
  StaggerItem,
  Tilt3DCard,
} from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { DISTRIBUTOR_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

const DIST_ICONS = { Boxes, Store, MapPinned, Gauge, FileSpreadsheet, Headphones };

const CAPABILITY_TAGS = [
  'Instant Allocation',
  'Guided Approval',
  'Zone Hierarchy',
  'Low-Stock Alerts',
  'Territory Exports',
  'Shared Audit Log',
];

export default function DistributorSolutionsPage() {
  const [activePhase, setActivePhase] = useState(0);

  return (
    <PageTransition>
      <PageMeta
        title="Distributor Solutions | Bulk Digital Key Allocation"
        description={`Empower mobile distribution networks with bulk digital activation key allocation, retailer onboarding, and territory reporting in ${BRAND_NAME}.`}
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-amber">
              <span className="h-2 w-2 rounded-full bg-brand-amber animate-pulse" />
              {DISTRIBUTOR_DATA.eyebrow}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {DISTRIBUTOR_DATA.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {DISTRIBUTOR_DATA.subtitle}
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/become-partner"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-colors"
              >
                Apply as a Distributor <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Request Business Inquiry
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Tilt3DCard maxTilt={3.5}>
              <div className="rounded-3xl border border-white/20 bg-white p-6 text-brand-charcoal shadow-elevated space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div>
                    <div className="text-xs font-bold uppercase text-brand-royal">
                      Distributor Console Preview
                    </div>
                    <div className="font-heading text-lg font-extrabold text-brand-deep">
                      Territory &amp; Key Allocation Desk
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-brand-deep">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-amber animate-pulse" />
                    Sample View
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {DISTRIBUTOR_DATA.metricsOverview.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl bg-gradient-to-br from-surface-canvas to-blue-50/50 border border-slate-200 p-3.5"
                    >
                      <div className="text-[11px] font-semibold text-slate-500">{m.label}</div>
                      <div className="mt-1 font-heading text-sm font-extrabold text-brand-deep">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[11px] text-slate-500">{m.note}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-surface-canvas p-4 space-y-2.5 text-xs">
                  <div className="font-bold text-brand-deep">Sample Territory Key Ledger</div>
                  <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 border border-slate-200">
                    <span className="font-semibold text-brand-deep">North Zone Retail Group</span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-bold text-emerald-700">
                      Keys Allocated
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2.5 border border-slate-200">
                    <span className="font-semibold text-brand-deep">Metro Electronics Counter</span>
                    <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 font-bold text-amber-800">
                      Low-Balance Alert
                    </span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* Light & Attractive Distributor Capability Cards */}
      <section className="py-16 sm:py-24 bg-surface-canvas">
        <div className="site-container">
          <SectionHeader
            eyebrow="Distributor Capabilities"
            title="Centralized Controls That Reduce Operational Complexity"
            subtitle="Replace informal spreadsheets and chat approvals with an auditable distributor command center."
          />

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISTRIBUTOR_DATA.capabilities.map((cap, idx) => {
              const Icon = DIST_ICONS[cap.icon] || Boxes;
              const numLabel = String(idx + 1).padStart(2, '0');
              const tag = CAPABILITY_TAGS[idx] || 'Distributor Tool';

              return (
                <StaggerItem key={cap.title}>
                  <Tilt3DCard maxTilt={4}>
                    <div className="group relative h-full overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-soft hover:border-brand-royal/60 hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                      {/* Bright Pastel Top Ribbon */}
                      <div className="h-1.5 w-full bg-gradient-to-r from-brand-royal via-sky-400 to-brand-amber opacity-80 group-hover:opacity-100 transition-opacity" />

                      {/* Soft Pastel Corner Circle Decoration */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-10 -bottom-10 h-36 w-36 rounded-full bg-gradient-to-br from-blue-50 to-amber-50 transition-transform duration-500 group-hover:scale-125"
                      />

                      <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-50 via-white to-amber-50 border border-blue-200/80 text-brand-royal flex items-center justify-center shadow-2xs transition-transform duration-200 group-hover:scale-110">
                              <Icon className="h-6 w-6 text-brand-royal group-hover:text-brand-amber transition-colors" />
                            </div>
                            <span className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-[11px] font-bold text-brand-royal">
                              {numLabel} • {tag}
                            </span>
                          </div>

                          <h3 className="mt-5 font-heading text-xl font-extrabold text-brand-deep group-hover:text-brand-royal transition-colors">
                            {cap.title}
                          </h3>
                          <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                            {cap.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-brand-deep">
                          <span className="inline-flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full bg-brand-amber" />
                            Ready for Network Rollout
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 text-brand-royal transition-transform group-hover:translate-x-1 group-hover:text-brand-amber" />
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Light Interactive Onboarding Timeline */}
      <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
        <div className="site-container">
          <SectionHeader
            eyebrow="Onboarding Timeline"
            title="Launch Your Distribution Workspace Quickly"
            subtitle="Hover or click any phase to preview your rollout schedule."
          />

          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-11 left-[16%] right-[16%] h-1 rounded-full bg-slate-100 overflow-hidden z-0"
            >
              <motion.div
                animate={{
                  width: `${((activePhase + 1) / DISTRIBUTOR_DATA.onboardingTimeline.length) * 100}%`,
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-brand-royal to-brand-amber"
              />
            </div>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {DISTRIBUTOR_DATA.onboardingTimeline.map((step, idx) => {
                const isSelected = activePhase === idx;
                return (
                  <StaggerItem key={step.phase}>
                    <Tilt3DCard maxTilt={3.5}>
                      <button
                        type="button"
                        onClick={() => setActivePhase(idx)}
                        onMouseEnter={() => setActivePhase(idx)}
                        aria-pressed={isSelected}
                        className={`group w-full h-full text-left rounded-3xl border p-6 sm:p-7 transition-all duration-200 flex flex-col justify-between space-y-4 ${
                          isSelected
                            ? 'border-brand-royal bg-gradient-to-br from-white via-blue-50/40 to-amber-50/50 shadow-elevated ring-2 ring-brand-royal/20 -translate-y-1.5'
                            : 'border-slate-200 bg-surface-canvas hover:bg-white hover:border-brand-royal/60 hover:-translate-y-1 shadow-soft'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold uppercase ${
                                isSelected
                                  ? 'bg-brand-amber text-brand-charcoal shadow-amber'
                                  : 'bg-white border border-slate-200 text-brand-royal'
                              }`}
                            >
                              <CheckCircle2 className="h-3.5 w-3.5" />
                              {step.phase}
                            </span>
                            <span className="text-xs font-bold text-slate-400">
                              0{idx + 1} / 03
                            </span>
                          </div>
                          <h3 className="font-heading text-xl font-extrabold text-brand-deep">
                            {step.title}
                          </h3>
                          <p className="text-sm text-slate-600 leading-relaxed">{step.detail}</p>
                        </div>

                        <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-brand-royal">
                          <span>{isSelected ? 'Highlighted Phase' : 'View Phase'}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1 text-brand-amber" />
                        </div>
                      </button>
                    </Tilt3DCard>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Ready to Streamline Your Retail Distribution Network?"
        primaryLabel="Submit Distributor Inquiry"
        primaryPath="/become-partner"
      />
    </PageTransition>
  );
}
