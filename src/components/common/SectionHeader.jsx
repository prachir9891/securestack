import React from 'react';
import { Reveal } from './MotionPrimitives';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  dark = false,
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left max-w-3xl' : 'text-center max-w-3xl mx-auto';

  return (
    <Reveal className={`${alignment} ${className}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-bold uppercase tracking-wider ${
            dark
              ? 'border-white/20 bg-white/10 text-brand-amber'
              : 'border-brand-royal/20 bg-blue-50 text-brand-royal'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand-amber" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 font-heading text-3xl sm:text-4xl font-extrabold leading-tight ${
          dark ? 'text-white' : 'text-brand-deep'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
