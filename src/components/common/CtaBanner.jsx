import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BRAND_NAME } from '../../config/brand';
import { Reveal } from './MotionPrimitives';

export default function CtaBanner({
  heading = 'Build a More Connected Mobile Financing Business',
  description = `Discover how ${BRAND_NAME} can support your retail network, organize installment operations and simplify everyday device financing management.`,
  primaryLabel = 'Schedule Your Demo',
  primaryPath = '/contact',
  secondaryLabel = 'Become a Partner',
  secondaryPath = '/become-partner',
}) {
  return (
    <section className="py-16 sm:py-20 bg-surface-canvas">
      <div className="site-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-brand-sky-border bg-gradient-to-br from-brand-navy-card via-brand-navy to-brand-navy-dark px-6 py-12 sm:px-12 sm:py-16 shadow-elevated">
            {/* Brand palette decorative accents */}
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-brand-sky/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-brand-lime/20 blur-3xl" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-brand-lime border border-white/15">
                  <Sparkles className="h-3.5 w-3.5" />
                  Partner &amp; Product Walkthrough
                </span>
                <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                  {heading}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                  {description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
                <Link
                  to={primaryPath}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-lime px-6 py-3.5 text-sm sm:text-base font-bold text-brand-navy-dark shadow-glowLime transition-all duration-300 hover:bg-lime-400 hover:-translate-y-0.5"
                >
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={secondaryPath}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-sky-border bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                >
                  {secondaryLabel}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
