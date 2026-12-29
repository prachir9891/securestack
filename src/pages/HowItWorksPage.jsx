import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { AnimatedHeroWave, PageTransition, Reveal } from '../components/common/MotionPrimitives';
import ProcessTimeline from '../components/interactive/ProcessTimeline';
import CtaBanner from '../components/common/CtaBanner';
import { HOW_IT_WORKS_DATA } from '../data/solutionsData';

export default function HowItWorksPage() {
  return (
    <PageTransition>
      <PageMeta
        title="How It Works | Smartphone Financing Workflow"
        description="See how financed smartphones are enrolled, monitored with EMI reminders, and released cleanly upon final installment completion."
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container text-center">
          <SectionHeader
            dark
            eyebrow={HOW_IT_WORKS_DATA.eyebrow}
            title={HOW_IT_WORKS_DATA.title}
            subtitle={HOW_IT_WORKS_DATA.subtitle}
          />
          <div className="mt-8 flex justify-center gap-3.5">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-colors"
            >
              Book a Guided Walkthrough <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-canvas">
        <div className="site-container">
          <ProcessTimeline />

          <div className="mt-14 space-y-6">
            {HOW_IT_WORKS_DATA.detailedSteps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.05}>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-5">
                    <span className="inline-block rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-bold text-brand-deep">
                      {item.step}
                    </span>
                    <h3 className="mt-3 font-heading text-2xl font-extrabold text-brand-deep">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-7 rounded-2xl bg-surface-canvas border border-slate-200 p-5 space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-royal">
                      Operational Outcomes
                    </div>
                    {item.outcomes.map((outcome) => (
                      <div key={outcome} className="flex items-start gap-2.5 text-sm text-brand-charcoal">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-amber mt-0.5" />
                        <span>{outcome}</span>
                      </div>
                    ))}
                  </div>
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
