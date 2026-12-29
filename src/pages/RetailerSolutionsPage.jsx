import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, HelpCircle, Smartphone } from 'lucide-react';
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
import { RETAILER_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

export default function RetailerSolutionsPage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <PageTransition>
      <PageMeta
        title="Retailer Solutions | Mobile EMI Locker & Checkout Tools"
        description={`Simplify customer onboarding, device registration, EMI schedules, and automated reminders at your retail counter with ${BRAND_NAME}.`}
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-amber">
              <span className="h-2 w-2 rounded-full bg-brand-amber animate-pulse" />
              {RETAILER_DATA.eyebrow}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {RETAILER_DATA.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {RETAILER_DATA.subtitle}
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-colors"
              >
                Request Retailer Demo <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/mobile-app"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Explore Mobile App
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <Tilt3DCard maxTilt={4}>
              <div className="w-full max-w-xs rounded-[2.2rem] border-[6px] border-brand-deep bg-white p-4 text-brand-charcoal shadow-elevated space-y-3.5">
                <div className="mx-auto h-3.5 w-24 rounded-full bg-brand-deep" />
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-brand-deep">{BRAND_NAME} Store Desk</span>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                    Counter Ready
                  </span>
                </div>
                <div className="rounded-2xl bg-blue-50 border border-blue-200 p-3.5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-deep">
                    <Smartphone className="h-4 w-4 text-brand-royal" />
                    Quick Device Enrollment
                  </div>
                  <div className="text-[11px] text-slate-600">
                    1. Verify IMEI &amp; Consent • 2. Assign Key • 3. Save EMI Schedule
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-canvas p-3">
                    <span className="font-semibold text-brand-deep">Digital Key Balance</span>
                    <span className="font-bold text-emerald-700">Synced Live</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-surface-canvas p-3">
                    <span className="font-semibold text-brand-deep">EMI Reminders</span>
                    <span className="font-bold text-brand-royal">Automated</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* Light Mode Storefront Capabilities Accordion */}
      <section className="py-16 sm:py-20 bg-surface-canvas">
        <div className="site-container">
          <SectionHeader
            eyebrow="Storefront Capabilities"
            title="Built for Everyday Retail Counter Speed"
            subtitle="Select any feature below to inspect how it supports your store team."
          />

          <div className="mt-10 max-w-4xl mx-auto space-y-3.5">
            {RETAILER_DATA.expandableFeatures.map((feat, idx) => {
              const isOpen = activeFeature === idx;
              const numLabel = String(idx + 1).padStart(2, '0');
              return (
                <motion.div
                  key={feat.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.25, delay: idx * 0.04 }}
                  className={`relative overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? 'border-brand-royal shadow-elevated ring-1 ring-brand-royal/20'
                      : 'border-slate-200 hover:border-brand-royal/50 shadow-soft'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1 transition-opacity duration-200 bg-gradient-to-b from-brand-royal to-brand-amber ${
                      isOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveFeature(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left"
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 h-8 w-8 rounded-xl text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-brand-amber text-brand-charcoal shadow-amber'
                            : 'bg-blue-50 text-brand-royal border border-blue-100'
                        }`}
                      >
                        {numLabel}
                      </span>
                      <div>
                        <h3 className="font-heading text-lg font-extrabold text-brand-deep">
                          {feat.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">{feat.summary}</p>
                      </div>
                    </div>
                    <span
                      className={`h-8 w-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-brand-amber text-brand-charcoal rotate-180'
                          : 'bg-slate-100 text-brand-deep'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pt-1">
                          <div className="rounded-xl bg-gradient-to-br from-blue-50/70 to-amber-50/50 border border-blue-100 p-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                            {feat.details}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Three Steps to Launch */}
      <section className="py-16 sm:py-20 bg-white border-y border-slate-200">
        <div className="site-container">
          <SectionHeader
            eyebrow="Getting Started"
            title="Three Steps to Launch at Your Mobile Store"
          />
          <StaggerGrid className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {RETAILER_DATA.onboardingSteps.map((st) => (
              <StaggerItem key={st.step}>
                <Tilt3DCard maxTilt={3.5}>
                  <div className="group h-full rounded-3xl border border-slate-200 bg-surface-canvas p-6 sm:p-7 hover:bg-white hover:border-brand-royal hover:shadow-soft transition-all duration-200">
                    <div className="h-10 w-10 rounded-full bg-brand-amber text-brand-charcoal font-heading font-extrabold flex items-center justify-center shadow-amber transition-transform duration-200 group-hover:scale-110">
                      {st.step}
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-extrabold text-brand-deep">
                      {st.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{st.desc}</p>
                  </div>
                </Tilt3DCard>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Attractive Light-Mode Retailer FAQ Section */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-surface-canvas via-blue-50/40 to-white">
        <div className="site-container">
          <SectionHeader
            eyebrow="Retailer FAQ"
            title="Common Questions from Mobile Store Teams"
            subtitle="Everything store owners and counter staff ask about onboarding, key replenishment, and unlocking."
          />

          <div className="mt-10 max-w-4xl mx-auto space-y-4">
            {RETAILER_DATA.faqs.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <motion.div
                  key={faq.question}
                  initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.28, delay: idx * 0.05 }}
                  className={`group relative overflow-hidden rounded-3xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? 'border-brand-royal shadow-elevated ring-2 ring-brand-royal/15'
                      : 'border-slate-200 shadow-soft hover:border-brand-royal/50 hover:-translate-y-0.5'
                  }`}
                >
                  {/* Animated left accent bar */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-brand-royal via-sky-400 to-brand-amber transition-opacity duration-200 ${
                      isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`h-9 w-9 rounded-2xl text-xs font-extrabold flex items-center justify-center shrink-0 transition-all duration-200 ${
                          isOpen
                            ? 'bg-brand-amber text-brand-charcoal shadow-amber scale-105'
                            : 'bg-gradient-to-br from-blue-50 to-amber-50 text-brand-royal border border-blue-200/80 group-hover:scale-105'
                        }`}
                      >
                        Q{idx + 1}
                      </span>
                      <span className="font-heading text-base sm:text-lg font-extrabold text-brand-deep leading-snug">
                        {faq.question}
                      </span>
                    </div>

                    <span
                      className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isOpen
                          ? 'bg-brand-deep text-brand-amber rotate-180'
                          : 'bg-surface-canvas text-brand-deep border border-slate-200 group-hover:border-brand-royal'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-7 pb-6 pt-1">
                          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-amber-50/50 p-4 sm:p-5 space-y-2">
                            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-brand-royal">
                              <HelpCircle className="h-3.5 w-3.5 text-brand-amber" />
                              Store Workflow Answer
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 ml-1" />
                            </div>
                            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
