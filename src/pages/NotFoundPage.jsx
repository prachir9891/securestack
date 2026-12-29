import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import { PageTransition } from '../components/common/MotionPrimitives';

export default function NotFoundPage() {
  return (
    <PageTransition>
      <PageMeta title="404 Page Not Found" />
      <section className="py-24 sm:py-32 px-4 bg-surface-canvas">
        <div className="max-w-xl mx-auto text-center space-y-6 rounded-3xl border border-surface-border bg-brand-navy-card p-8 sm:p-12 shadow-soft">
          <div className="mx-auto h-14 w-14 rounded-2xl bg-brand-sky-soft border border-brand-sky-border flex items-center justify-center text-brand-sky">
            <Compass className="h-7 w-7" />
          </div>
          <div className="text-sm font-extrabold uppercase tracking-widest text-brand-lime">
            Error 404
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            The URL you followed may have moved or is no longer available. Return to the homepage
            or explore our solutions below.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-lime px-6 py-3 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-xl border border-brand-sky-border bg-brand-sky-soft px-6 py-3 text-sm font-semibold text-white hover:bg-brand-sky/20"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
