import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  LineChart,
  MessageSquareDot,
  ShieldCheck,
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
import WorkspaceShowcase from '../components/interactive/WorkspaceShowcase';
import CtaBanner from '../components/common/CtaBanner';
import { PLATFORM_OVERVIEW_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

const PILLAR_ICONS = { Layers, ShieldCheck, MessageSquareDot, LineChart };

const PILLAR_META = [
  { tag: 'Unified Network', route: '/solutions/distributors', cta: 'Distributor Hub' },
  { tag: 'Consented MDM', route: '/features', cta: 'Security Controls' },
  { tag: 'Reminder Cadence', route: '/solutions/retailers', cta: 'Retailer Flow' },
  { tag: 'Portfolio Reports', route: '/solutions/nbfc-lenders', cta: 'Lender Analytics' },
];

export default function PlatformOverviewPage() {
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <PageTransition>
      <PageMeta
        title="Platform Overview | EMI Management Software"
        description={`Explore how ${BRAND_NAME} unifies EMI management software, digital activation keys, and mobile device management in one workspace.`}
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-amber">
              <span className="h-2 w-2 rounded-full bg-brand-amber animate-pulse" />
              {PLATFORM_OVERVIEW_DATA.eyebrow}
            </span>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {PLATFORM_OVERVIEW_DATA.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-200 leading-relaxed">
              {PLATFORM_OVERVIEW_DATA.subtitle}
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-colors"
              >
                Request a Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20"
              >
                See Workflow
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Core Architecture — Attractive Dark Fintech Pillar Cards */}
      <section className="py-16 sm:py-24 bg-[#030D2E] text-white border-b border-white/10 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-brand-royal/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-brand-amber/10 blur-3xl" />

        <div className="relative z-10 site-container">
          <SectionHeader
            dark
            eyebrow="Core Architecture"
            title="Four Pillars of Connected Smartphone Financing"
            subtitle="Designed to keep key supply, point-of-sale enrollment, customer reminders, and portfolio reporting working together."
          />

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {PLATFORM_OVERVIEW_DATA.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon] || Layers;
              const meta = PILLAR_META[idx] || PILLAR_META[0];
              const numLabel = String(idx + 1).padStart(2, '0');

              return (
                <StaggerItem key={pillar.title}>
                  <Tilt3DCard maxTilt={4}>
                    <div className="group relative h-full overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#071D49] to-[#04112E] shadow-elevated hover:border-brand-amber/80 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                      {/* Animated Top Gradient Accent Bar */}
                      <div className="h-1.5 w-full bg-gradient-to-r from-brand-royal via-brand-sky to-brand-amber opacity-80 group-hover:opacity-100 transition-opacity" />

                      {/* Subtle Rotating Corner Hexagon Watermark */}
                      <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-5 -bottom-5 h-32 w-32 opacity-10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                      >
                        <polygon points="32,4 58,19 58,45 32,60 6,45 6,19" stroke="#FF9E00" strokeWidth="3" />
                        <polygon points="32,14 48,23 48,41 32,50 16,41 16,23" stroke="#38BDF8" strokeWidth="2" />
                      </svg>

                      <div className="relative z-10 p-6 sm:p-8 space-y-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                              <div className="h-12 w-12 rounded-2xl bg-brand-amber text-brand-charcoal flex items-center justify-center shadow-amber transition-transform duration-200 group-hover:scale-110">
                                <Icon className="h-6 w-6" />
                              </div>
                              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-amber">
                                {meta.tag}
                              </span>
                            </div>

                            <span className="font-heading text-2xl font-extrabold text-white/20 group-hover:text-brand-amber/60 transition-colors">
                              {numLabel}
                            </span>
                          </div>

                          <h3 className="mt-5 font-heading text-2xl font-extrabold text-white group-hover:text-brand-amber transition-colors">
                            {pillar.title}
                          </h3>
                          <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                            <CheckCircle2 className="h-4 w-4 text-brand-amber" />
                            Core Platform Module
                          </span>
                          <Link
                            to={meta.route}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-amber hover:underline"
                          >
                            {meta.cta}
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </Link>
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

      {/* System Layers — Interactive Connected Dark/Royal Layer Cards */}
      <section className="py-16 sm:py-24 bg-surface-canvas border-b border-slate-200">
        <div className="site-container">
          <SectionHeader
            eyebrow="System Layers"
            title="How Data &amp; Policy Signals Flow Across the Platform"
            subtitle="Click or hover any architecture layer to inspect its operational role."
          />

          <div className="relative mt-12">
            {/* Animated Flow Line on Desktop */}
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-11 left-[16%] right-[16%] h-1 rounded-full bg-slate-200 overflow-hidden z-0"
            >
              <motion.div
                animate={{ width: `${((activeLayer + 1) / PLATFORM_OVERVIEW_DATA.architectureLayers.length) * 100}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-brand-royal to-brand-amber"
              />
            </div>

            <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {PLATFORM_OVERVIEW_DATA.architectureLayers.map((item, idx) => {
                const isSelected = activeLayer === idx;
                return (
                  <StaggerItem key={item.layer}>
                    <Tilt3DCard maxTilt={3.5}>
                      <button
                        type="button"
                        onClick={() => setActiveLayer(idx)}
                        onMouseEnter={() => setActiveLayer(idx)}
                        aria-pressed={isSelected}
                        className={`group w-full h-full text-left rounded-3xl border p-6 sm:p-8 transition-all duration-200 flex flex-col justify-between space-y-5 ${
                          isSelected
                            ? 'border-brand-amber bg-gradient-to-br from-[#0A3A82] to-[#030D2E] text-white shadow-elevated ring-2 ring-brand-amber/40 -translate-y-1.5'
                            : 'border-slate-200 bg-white text-brand-deep shadow-soft hover:border-brand-royal hover:-translate-y-1'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                                isSelected
                                  ? 'bg-brand-amber text-brand-charcoal'
                                  : 'bg-blue-50 text-brand-royal border border-blue-200'
                              }`}
                            >
                              {item.layer}
                            </span>
                            <span
                              className={`h-2.5 w-2.5 rounded-full ${
                                isSelected ? 'bg-brand-amber animate-pulse' : 'bg-slate-300'
                              }`}
                            />
                          </div>

                          <h3
                            className={`font-heading text-xl font-extrabold ${
                              isSelected ? 'text-white' : 'text-brand-deep'
                            }`}
                          >
                            {item.heading}
                          </h3>
                          <p
                            className={`text-sm leading-relaxed ${
                              isSelected ? 'text-slate-200' : 'text-slate-600'
                            }`}
                          >
                            {item.summary}
                          </p>
                        </div>

                        <div
                          className={`pt-3 border-t text-xs font-bold flex items-center justify-between ${
                            isSelected
                              ? 'border-white/15 text-brand-amber'
                              : 'border-slate-100 text-brand-royal'
                          }`}
                        >
                          <span>{isSelected ? 'Active Architecture Layer' : 'Inspect Layer'}</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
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

      <section className="py-16 sm:py-20 bg-white">
        <div className="site-container">
          <SectionHeader
            eyebrow="Interactive Preview"
            title="Inspect the Console &amp; Mobile Modules"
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
