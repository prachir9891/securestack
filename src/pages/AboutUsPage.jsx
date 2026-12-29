import React from 'react';
import { Compass, Cpu, Handshake, Info, Scale } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { ABOUT_US_DATA } from '../data/companyData';
import { BRAND_NAME } from '../config/brand';

const VAL_ICONS = { Compass, Scale, Cpu, Handshake };

export default function AboutUsPage() {
  return (
    <PageTransition>
      <PageMeta
        title="About Us | Our Mission, Vision & Product Philosophy"
        description={`Learn about ${BRAND_NAME}'s mission, values, and responsible approach to smartphone financing and mobile device management.`}
      />

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container text-center">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky-border bg-brand-sky-soft px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-sky">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
              {ABOUT_US_DATA.eyebrow}
            </span>
            <h1 className="mt-4 font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {ABOUT_US_DATA.title}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
              {ABOUT_US_DATA.intro}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-3xl border border-brand-sky-border bg-brand-navy-card p-8 shadow-soft">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-sky">
                Purpose
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-white">
                {ABOUT_US_DATA.mission.title}
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                {ABOUT_US_DATA.mission.text}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-brand-lime-border bg-brand-navy-card p-8 shadow-soft">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-lime">
                Direction
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-white">
                {ABOUT_US_DATA.vision.title}
              </h2>
              <p className="mt-3 text-base text-slate-300 leading-relaxed">
                {ABOUT_US_DATA.vision.text}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-canvas border-y border-surface-border">
        <div className="site-container">
          <SectionHeader
            eyebrow="Core Business Values"
            title="Principles Guiding Every Release"
          />
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_US_DATA.values.map((val, idx) => {
              const Icon = VAL_ICONS[val.icon] || Compass;
              return (
                <Reveal key={val.title} delay={idx * 0.05}>
                  <div className="h-full rounded-3xl border border-surface-border bg-brand-navy-card p-6">
                    <div className="h-11 w-11 rounded-2xl bg-surface-canvas border border-surface-border text-brand-lime flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-extrabold text-white">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{val.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ABOUT_US_DATA.philosophy.map((item, idx) => (
              <Reveal key={item.heading} delay={idx * 0.05}>
                <div className="h-full rounded-3xl border border-surface-border bg-brand-navy-card p-7 shadow-soft">
                  <h3 className="font-heading text-xl font-extrabold text-white">
                    {item.heading}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-5 flex items-start gap-3 text-sm text-slate-200">
            <Info className="h-5 w-5 shrink-0 text-brand-sky mt-0.5" />
            <p>{ABOUT_US_DATA.authenticityNotice}</p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
