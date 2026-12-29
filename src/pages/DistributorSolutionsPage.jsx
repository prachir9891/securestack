import React from 'react';
import { Link } from 'react-router-dom';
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
import { PageTransition, Reveal, Tilt3DCard } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { DISTRIBUTOR_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

const DIST_ICONS = { Boxes, Store, MapPinned, Gauge, FileSpreadsheet, Headphones };

export default function DistributorSolutionsPage() {
  return (
    <PageTransition>
      <PageMeta
        title="Distributor Solutions | Bulk Digital Key Allocation"
        description={`Empower mobile distribution networks with bulk digital activation key allocation, retailer onboarding, and territory reporting in ${BRAND_NAME}.`}
      />

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky-border bg-brand-sky-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-sky">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
              {DISTRIBUTOR_DATA.eyebrow}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {DISTRIBUTOR_DATA.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {DISTRIBUTOR_DATA.subtitle}
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/become-partner"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-lime px-6 py-3.5 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
              >
                Apply as a Distributor <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-sky-border bg-brand-sky-soft px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-sky/20"
              >
                Request Business Inquiry
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-brand-sky-border bg-brand-navy-card p-6 shadow-elevated space-y-4">
              <div className="flex items-center justify-between border-b border-surface-border pb-3">
                <div>
                  <div className="text-xs font-bold uppercase text-brand-sky">
                    Distributor Console Preview
                  </div>
                  <div className="font-heading text-lg font-extrabold text-white">
                    Territory &amp; Key Allocation Desk
                  </div>
                </div>
                <span className="rounded-full bg-brand-lime-soft border border-brand-lime-border px-3 py-1 text-xs font-bold text-brand-lime">
                  Illustrative UI
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {DISTRIBUTOR_DATA.metricsOverview.map((m) => (
                  <div key={m.label} className="rounded-2xl bg-surface-canvas border border-surface-border p-3.5">
                    <div className="text-[11px] font-semibold text-slate-400">{m.label}</div>
                    <div className="mt-1 font-heading text-sm font-extrabold text-white">{m.value}</div>
                    <div className="mt-1 text-[11px] text-slate-400">{m.note}</div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-surface-border bg-surface-canvas p-4 space-y-2.5 text-xs">
                <div className="font-bold text-white">Sample Territory Key Ledger</div>
                <div className="flex items-center justify-between rounded-xl bg-brand-navy-card px-3.5 py-2.5 border border-surface-border">
                  <span className="font-semibold text-white">North Zone Retail Group</span>
                  <span className="rounded-full bg-brand-lime-soft px-2.5 py-0.5 font-bold text-brand-lime">
                    Keys Allocated
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-xl bg-brand-navy-card px-3.5 py-2.5 border border-surface-border">
                  <span className="font-semibold text-white">Metro Electronics Counter</span>
                  <span className="rounded-full bg-brand-sky-soft px-2.5 py-0.5 font-bold text-brand-sky">
                    Low-Balance Alert
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow="Distributor Capabilities"
            title="Centralized Controls That Reduce Operational Complexity"
            subtitle="Replace informal spreadsheets and chat approvals with an auditable distributor command center."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DISTRIBUTOR_DATA.capabilities.map((cap, idx) => {
              const Icon = DIST_ICONS[cap.icon] || Boxes;
              return (
                <Reveal key={cap.title} delay={idx * 0.05}>
                  <Tilt3DCard maxTilt={3.5}>
                    <div className="h-full rounded-3xl border border-surface-border bg-brand-navy-card p-6 shadow-soft hover:border-brand-sky hover:shadow-elevated transition-all duration-300">
                      <div className="h-11 w-11 rounded-2xl bg-surface-canvas border border-surface-border text-brand-lime flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-extrabold text-white">
                        {cap.title}
                      </h3>
                      <p className="mt-2 text-sm text-slate-300 leading-relaxed">{cap.description}</p>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-canvas border-t border-surface-border">
        <div className="site-container">
          <SectionHeader
            eyebrow="Onboarding Timeline"
            title="Launch Your Distribution Workspace Quickly"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {DISTRIBUTOR_DATA.onboardingTimeline.map((step) => (
              <div
                key={step.phase}
                className="rounded-2xl border border-brand-sky-border bg-brand-navy-card p-6 space-y-2"
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-brand-lime">
                  <CheckCircle2 className="h-4 w-4" /> {step.phase}
                </span>
                <h3 className="font-heading text-lg font-extrabold text-white">{step.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{step.detail}</p>
              </div>
            ))}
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
