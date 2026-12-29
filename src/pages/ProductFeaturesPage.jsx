import React from 'react';
import {
  Bell,
  CalendarDays,
  Download,
  KeyRound,
  Lock,
  PhoneCall,
  Smartphone,
  Unlock,
  Users,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { AnimatedHeroWave, PageTransition, Reveal, Tilt3DCard } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { FEATURES_DATA } from '../data/solutionsData';
import { BRAND_NAME } from '../config/brand';

const FEAT_ICONS = {
  Lock,
  Smartphone,
  Unlock,
  CalendarDays,
  Bell,
  PhoneCall,
  KeyRound,
  Users,
  Download,
};

export default function ProductFeaturesPage() {
  return (
    <PageTransition>
      <PageMeta
        title="Product Features | EMI Locker & Digital Key Platform"
        description={`Review all product features inside ${BRAND_NAME}, including EMI locker app policies, automated reminders, digital key ledgers, and analytics exports.`}
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container text-center">
          <SectionHeader
            dark
            eyebrow={FEATURES_DATA.eyebrow}
            title={FEATURES_DATA.title}
            subtitle={FEATURES_DATA.subtitle}
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-canvas">
        <div className="site-container space-y-16">
          {FEATURES_DATA.categories.map((group) => (
            <div key={group.category} className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-brand-amber" />
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-deep">
                  {group.category}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {group.items.map((item, idx) => {
                  const Icon = FEAT_ICONS[item.icon] || Lock;
                  return (
                    <Reveal key={item.title} delay={idx * 0.05}>
                      <Tilt3DCard maxTilt={3.5}>
                        <div className="h-full rounded-3xl border border-slate-200 bg-white p-6 shadow-soft hover:border-brand-royal hover:shadow-elevated transition-all duration-200">
                          <div className="h-11 w-11 rounded-2xl bg-brand-deep text-brand-amber flex items-center justify-center">
                            <Icon className="h-5 w-5" />
                          </div>
                          <h3 className="mt-4 font-heading text-lg font-extrabold text-brand-deep">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                        </div>
                      </Tilt3DCard>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
