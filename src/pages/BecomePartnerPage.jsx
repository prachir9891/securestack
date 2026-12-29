import React from 'react';
import { Building2, CheckCircle2, Landmark, Store } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { AnimatedHeroWave, PageTransition, Reveal } from '../components/common/MotionPrimitives';
import InquiryForm from '../components/forms/InquiryForm';
import { BRAND_NAME } from '../config/brand';

const PARTNER_TRACKS = [
  {
    icon: Building2,
    title: 'Regional Distributors',
    description:
      'Manage bulk digital activation key pools, onboard local retailers, and track regional activations.',
  },
  {
    icon: Store,
    title: 'Mobile Retailers',
    description:
      'Enroll financed handsets quickly at checkout, automate EMI reminders, and keep clear customer records.',
  },
  {
    icon: Landmark,
    title: 'NBFCs & Lending Partners',
    description:
      'Establish uniform policy governance, repayment visibility, and auditable dealer coordination.',
  },
];

export default function BecomePartnerPage() {
  return (
    <PageTransition>
      <PageMeta
        title="Become a Partner | Distributor, Retailer & Lender Onboarding"
        description={`Partner with ${BRAND_NAME} as a smartphone distributor, mobile retailer, or lending institution.`}
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container text-center">
          <SectionHeader
            dark
            eyebrow="Partner Program"
            title={`Grow Your Financing Network with ${BRAND_NAME}`}
            subtitle="Select the partnership track that fits your business and submit your onboarding details to start a live walkthrough."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-canvas">
        <div className="site-container space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PARTNER_TRACKS.map((track, idx) => {
              const Icon = track.icon;
              return (
                <Reveal key={track.title} delay={idx * 0.06}>
                  <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                    <div className="h-11 w-11 rounded-2xl bg-brand-deep text-brand-amber flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-heading text-xl font-extrabold text-brand-deep">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {track.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-soft space-y-4">
              <h2 className="font-heading text-2xl font-extrabold text-brand-deep">
                What Happens After You Apply
              </h2>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0 mt-0.5" />
                  <span>Onboarding team reviews your business type, territory, and monthly volume.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0 mt-0.5" />
                  <span>Live demonstration of distributor, retailer, or lender dashboards.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-brand-amber shrink-0 mt-0.5" />
                  <span>Workspace provisioning and initial digital activation key allocation.</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm
                defaultBusinessType="Distributor"
                submitLabel="Submit Partner Application"
              />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
