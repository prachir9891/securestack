import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { BRAND_NAME } from '../../config/brand';
import { Reveal } from './MotionPrimitives';

export default function CtaBanner({
  heading = 'See it in action, live.',
  description = `Walk through ${BRAND_NAME}'s EMI management software, digital activation key controls, and automated reminder workflows with our onboarding specialists.`,
  primaryLabel = 'Schedule a Live Demo',
  primaryPath = '/contact',
}) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="w-full bg-cta-gradient py-16 sm:py-24 relative overflow-hidden">
      {/* Animated subtle decorative curved ribbon */}
      <motion.svg
        viewBox="0 0 600 180"
        animate={reduceMotion ? {} : { x: [0, -12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-0 bottom-0 h-48 w-[560px] opacity-25"
        aria-hidden="true"
      >
        <path d="M600 180 H80 C220 115, 420 90, 600 15 Z" fill="#80C327" />
      </motion.svg>
      <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-brand-sky/15 blur-3xl" />

      <div className="relative z-10 site-container">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-brand-amber mb-4">
                <Sparkles className="h-3.5 w-3.5" />
                Live Product Walkthrough
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                {heading}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-slate-200 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to={primaryPath}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-brand-amber px-8 py-4 text-base font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all duration-200 hover:-translate-y-0.5"
              >
                {primaryLabel}
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
