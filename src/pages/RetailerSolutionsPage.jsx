import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown, Smartphone } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { RETAILER_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

export default function RetailerSolutionsPage() {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <PageTransition>
      <PageMeta
        title="Retailer Solutions | Mobile EMI Locker & Checkout Tools"
        description={`Simplify customer onboarding, device registration, EMI schedules, and automated reminders at your retail counter with ${BRAND_NAME}.`}
      />

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-lime-border bg-brand-lime-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
              {RETAILER_DATA.eyebrow}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {RETAILER_DATA.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {RETAILER_DATA.subtitle}
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-lime px-6 py-3.5 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
              >
                Request Retailer Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/mobile-app"
                className="inline-flex items-center gap-2 rounded-xl border border-brand-sky-border bg-brand-sky-soft px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-sky/20"
              >
                Explore Mobile App
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-xs rounded-[2.2rem] border-[6px] border-brand-sky/50 bg-brand-navy-card p-4 shadow-elevated space-y-3.5">
              <div className="mx-auto h-3.5 w-24 rounded-full bg-surface-canvas" />
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">{BRAND_NAME} Store Desk</span>
                <span className="rounded-full bg-brand-lime-soft px-2.5 py-0.5 text-[11px] font-bold text-brand-lime">
                  Counter Ready
                </span>
              </div>
              <div className="rounded-2xl bg-brand-sky-soft border border-brand-sky-border p-3.5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <Smartphone className="h-4 w-4 text-brand-sky" />
                  Quick Device Enrollment
                </div>
                <div className="text-[11px] text-slate-300">
                  1. Verify IMEI &amp; Consent • 2. Assign Key • 3. Save EMI Schedule
                </div>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-surface-border bg-surface-canvas p-3">
                  <span className="font-semibold text-white">Digital Key Balance</span>
                  <span className="font-bold text-brand-lime">Synced Live</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-surface-border bg-surface-canvas p-3">
                  <span className="font-semibold text-white">EMI Reminders</span>
                  <span className="font-bold text-brand-sky">Automated</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow="Storefront Capabilities"
            title="Built for Everyday Retail Counter Speed"
            subtitle="Select any feature below to inspect how it supports your store team."
          />

          <div className="mt-10 max-w-4xl mx-auto space-y-3.5">
            {RETAILER_DATA.expandableFeatures.map((feat, idx) => {
              const isOpen = activeFeature === idx;
              return (
                <div
                  key={feat.title}
                  className={`rounded-2xl border bg-brand-navy-card transition-all duration-300 ${
                    isOpen ? 'border-brand-sky shadow-soft' : 'border-surface-border'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveFeature(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                  >
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-white">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">{feat.summary}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-lime transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-surface-border text-sm sm:text-base text-slate-300 leading-relaxed">
                          {feat.details}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-canvas border-t border-surface-border">
        <div className="site-container">
          <SectionHeader
            eyebrow="Getting Started"
            title="Three Steps to Launch at Your Mobile Store"
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {RETAILER_DATA.onboardingSteps.map((st, idx) => (
              <Reveal key={st.step} delay={idx * 0.06}>
                <div className="h-full rounded-3xl border border-surface-border bg-brand-navy-card p-6 sm:p-7">
                  <div className="h-10 w-10 rounded-full bg-brand-lime text-brand-navy-dark font-heading font-extrabold flex items-center justify-center">
                    {st.step}
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-extrabold text-white">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{st.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
