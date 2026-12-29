import React from 'react';
import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { PageTransition } from '../components/common/MotionPrimitives';
import InquiryForm from '../components/forms/InquiryForm';
import { BRAND_CONFIG, BRAND_NAME } from '../config/brand';

export default function ContactPage() {
  return (
    <PageTransition>
      <PageMeta
        title="Contact Us & Request a Demo"
        description={`Contact ${BRAND_NAME} to schedule a product demonstration or discuss EMI management software for your retail, distribution, or lending operations.`}
      />

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container text-center">
          <SectionHeader
            eyebrow="Contact & Demos"
            title="Speak with Our Product &amp; Onboarding Team"
            subtitle={`Share your business requirements below to schedule a walkthrough of ${BRAND_NAME} or discuss partner onboarding.`}
          />
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-surface-section">
        <div className="site-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-surface-border bg-brand-navy-card p-6 sm:p-7 shadow-soft space-y-5">
              <h2 className="font-heading text-2xl font-extrabold text-white">
                Business Inquiry Channels
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Complete the inquiry form with your company profile and estimated monthly financed
                device volume so we can prepare a tailored demonstration.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-xl bg-brand-sky-soft border border-brand-sky-border text-brand-sky flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div className="text-sm">
                    <div className="font-bold text-white">Business &amp; Support Email</div>
                    <div className="text-slate-300">{BRAND_CONFIG.CONTACT.BUSINESS_EMAIL}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-xl bg-brand-lime-soft border border-brand-lime-border text-brand-lime flex items-center justify-center shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div className="text-sm">
                    <div className="font-bold text-white">Partner Desk</div>
                    <a
                      href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                      className="font-semibold text-brand-lime hover:underline"
                    >
                      {BRAND_CONFIG.CONTACT.PHONE}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-xl bg-brand-sky-soft border border-brand-sky-border text-brand-sky flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div className="text-sm">
                    <div className="font-bold text-white">Office Location</div>
                    <div className="text-slate-300">{BRAND_CONFIG.CONTACT.OFFICE_NOTICE}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-xl bg-brand-lime-soft border border-brand-lime-border text-brand-lime flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div className="text-sm">
                    <div className="font-bold text-white">Operating Hours</div>
                    <div className="text-slate-300">{BRAND_CONFIG.CONTACT.WORKING_HOURS}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-sky-border bg-brand-sky-soft p-4 flex items-start gap-3 text-xs text-slate-200">
              <Info className="h-4 w-4 shrink-0 text-brand-sky mt-0.5" />
              <span>
                Only verified corporate contact details should be published in{' '}
                <code className="font-mono font-semibold text-white">src/config/brand.js</code>{' '}
                before production launch.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm defaultBusinessType="Retailer" submitLabel="Request Demo & Submit Inquiry" />
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
