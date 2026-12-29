import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ListFilter, Smartphone, Wallet, Zap } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import { AnimatedHeroWave, PageTransition, Reveal, Tilt3DCard } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { MOBILE_APP_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

const APP_ICONS = { Zap, CheckCircle2, Wallet, ListFilter };

const MOBILE_SCREENS = [
  {
    id: 'enroll',
    label: 'Enroll Device',
    title: 'Counter Onboarding Checklist',
    lines: ['IMEI Scan & Validation', 'Customer Consent Confirmation', 'EMI Calendar Attachment'],
  },
  {
    id: 'keys',
    label: 'Key Wallet',
    title: 'Digital Activation Key Ledger',
    lines: ['Available Store Keys: Ready', 'Recent Allocation Synced', 'One-Tap Request to Distributor'],
  },
  {
    id: 'watchlist',
    label: 'Due Watchlist',
    title: 'Upcoming & Overdue Accounts',
    lines: ['Pre-Due Reminders Sent', 'Pending Payment Verification', 'Instant Unlock Upon Receipt'],
  },
];

export default function MobileAppPage() {
  const [selectedScreen, setSelectedScreen] = useState(MOBILE_SCREENS[0].id);
  const currentScreen = MOBILE_SCREENS.find((s) => s.id === selectedScreen) || MOBILE_SCREENS[0];

  return (
    <PageTransition>
      <PageMeta
        title="Mobile Application | Retailer & Field Companion App"
        description={`Explore the ${BRAND_NAME} mobile application for counter device enrollment, digital key management, and installment verification.`}
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-amber">
              <Smartphone className="h-3.5 w-3.5" />
              {MOBILE_APP_DATA.eyebrow}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {MOBILE_APP_DATA.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              {MOBILE_APP_DATA.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-colors"
              >
                Request App Walkthrough <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/become-partner"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20"
              >
                Partner Onboarding
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="flex flex-wrap justify-center gap-2 mb-5">
              {MOBILE_SCREENS.map((scr) => (
                <button
                  key={scr.id}
                  type="button"
                  onClick={() => setSelectedScreen(scr.id)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                    selectedScreen === scr.id
                      ? 'bg-brand-amber text-brand-charcoal'
                      : 'bg-white/10 border border-white/20 text-white hover:bg-white/20'
                  }`}
                >
                  {scr.label}
                </button>
              ))}
            </div>

            <div className="w-full max-w-xs rounded-[2.2rem] border-[6px] border-brand-deep bg-white p-5 text-brand-charcoal shadow-elevated space-y-4">
              <div className="mx-auto h-3.5 w-20 rounded-full bg-brand-deep" />
              <div className="text-xs font-bold uppercase text-brand-royal">
                {BRAND_NAME} Field App
              </div>
              <h3 className="font-heading text-lg font-extrabold text-brand-deep">
                {currentScreen.title}
              </h3>
              <div className="space-y-2.5">
                {currentScreen.lines.map((line) => (
                  <div
                    key={line}
                    className="flex items-center gap-2.5 rounded-xl bg-surface-canvas border border-slate-200 p-3 text-xs font-semibold text-brand-deep"
                  >
                    <CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOBILE_APP_DATA.highlights.map((item, idx) => {
            const Icon = APP_ICONS[item.icon] || Zap;
            return (
              <Reveal key={item.title} delay={idx * 0.05}>
                <Tilt3DCard maxTilt={3.5}>
                  <div className="h-full rounded-3xl border border-slate-200 bg-surface-canvas p-6 shadow-soft hover:border-brand-royal transition-all duration-200">
                    <div className="h-11 w-11 rounded-2xl bg-brand-deep text-brand-amber flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-extrabold text-brand-deep">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </Tilt3DCard>
              </Reveal>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
