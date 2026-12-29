import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, LineChart, MessageSquareDot, ShieldCheck } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import WorkspaceShowcase from '../components/interactive/WorkspaceShowcase';
import CtaBanner from '../components/common/CtaBanner';
import { PLATFORM_OVERVIEW_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

const PILLAR_ICONS = { Layers, ShieldCheck, MessageSquareDot, LineChart };

export default function PlatformOverviewPage() {
  return (
    <PageTransition>
      <PageMeta
        title="Platform Overview | EMI Management Software"
        description={`Explore how ${BRAND_NAME} unifies EMI management software, digital activation keys, and mobile device management in one workspace.`}
      />

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky-border bg-brand-sky-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-sky">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
              {PLATFORM_OVERVIEW_DATA.eyebrow}
            </span>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {PLATFORM_OVERVIEW_DATA.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              {PLATFORM_OVERVIEW_DATA.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-lime px-6 py-3 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
              >
                Request a Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-sky-border bg-brand-sky-soft px-6 py-3 text-sm font-semibold text-white hover:bg-brand-sky/20"
              >
                See 5-Stage Workflow
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow="Core Architecture"
            title="Four Pillars of Connected Smartphone Financing"
            subtitle="Designed to keep key supply, point-of-sale enrollment, customer reminders, and portfolio reporting working together."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLATFORM_OVERVIEW_DATA.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Layers;
              return (
                <Reveal key={pillar.title} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-surface-border bg-brand-navy-card p-7 shadow-soft hover:border-brand-sky hover:shadow-elevated transition-all duration-300">
                    <div className="h-12 w-12 rounded-2xl bg-brand-sky-soft border border-brand-sky-border text-brand-lime flex items-center justify-center">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-heading text-xl font-extrabold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-canvas border-y border-surface-border">
        <div className="site-container">
          <SectionHeader
            eyebrow="System Layers"
            title="How Data & Policy Signals Flow Across the Platform"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLATFORM_OVERVIEW_DATA.architectureLayers.map((item, idx) => (
              <Reveal key={item.layer} delay={idx * 0.06}>
                <div className="h-full rounded-3xl border border-brand-sky-border bg-brand-navy-card p-6 sm:p-7">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-sky">
                    {item.layer}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-extrabold text-white">
                    {item.heading}
                  </h3>
                  <p className="mt-3 text-sm text-slate-300 leading-relaxed">{item.summary}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow="Interactive Preview"
            title="Inspect the Console & Mobile Modules"
          />
          <div className="mt-10">
            <WorkspaceShowcase />
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
