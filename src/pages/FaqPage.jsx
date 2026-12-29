import React from 'react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import FaqAccordion from '../components/common/FaqAccordion';
import { PageTransition } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { FULL_FAQ_CATEGORIES } from '../data/companyData';
import { BRAND_NAME } from '../config/brand';

export default function FaqPage() {
  return (
    <PageTransition>
      <PageMeta
        title="Frequently Asked Questions"
        description={`Find answers about ${BRAND_NAME} device registration, digital activation keys, EMI payment schedules, and partner onboarding.`}
      />

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container text-center">
          <SectionHeader
            eyebrow="Help & Clarity"
            title="Frequently Asked Questions"
            subtitle="Detailed answers covering device onboarding, digital key allocation, automated reminders, and authorized policy controls."
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container">
          <div className="max-w-4xl mx-auto space-y-12">
            {FULL_FAQ_CATEGORIES.map((group) => (
              <div key={group.category} className="space-y-4">
                <h2 className="font-heading text-2xl font-extrabold text-white">
                  {group.category}
                </h2>
                <FaqAccordion items={group.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
