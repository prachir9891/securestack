import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Eye,
  FileLock2,
  Info,
  MessageCircle,
  SlidersHorizontal,
  Webhook,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { NBFC_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

const NBFC_ICONS = {
  Eye,
  SlidersHorizontal,
  MessageCircle,
  Building2,
  FileLock2,
  Webhook,
};

export default function NbfcSolutionsPage() {
  return (
    <PageTransition>
      <PageMeta
        title="Solutions for NBFCs & Lending Partners"
        description={`Connected device intelligence, repayment visibility, and configurable EMI policy governance for NBFCs and lending partners using ${BRAND_NAME}.`}
      />

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky-border bg-brand-sky-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-sky">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
              {NBFC_DATA.eyebrow}
            </span>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {NBFC_DATA.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              {NBFC_DATA.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-lime px-6 py-3.5 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
              >
                Schedule Lending Architecture Call <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow="Portfolio Oversight"
            title="Governance-First Tools for Smartphone Lending Channels"
            subtitle="Standardize merchant workflows, maintain auditability, and keep borrower communications clear."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {NBFC_DATA.pillars.map((item, idx) => {
              const Icon = NBFC_ICONS[item.icon] || Eye;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-3xl border border-surface-border bg-brand-navy-card p-6 shadow-soft hover:border-brand-sky hover:shadow-elevated transition-all duration-300">
                    <div className="h-11 w-11 rounded-2xl bg-brand-sky-soft border border-brand-sky-border text-brand-lime flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-5 flex items-start gap-3 text-sm text-slate-200">
            <Info className="h-5 w-5 shrink-0 text-brand-sky mt-0.5" />
            <p>{NBFC_DATA.governanceNote}</p>
          </div>
        </div>
      </section>

      <CtaBanner
        heading="Explore Lending Integration & Policy Configuration"
        primaryLabel="Request Lending Demo"
        primaryPath="/contact"
      />
    </PageTransition>
  );
}
