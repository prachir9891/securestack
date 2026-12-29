import React from 'react';
import { Reveal } from './MotionPrimitives';

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment = align === 'left' ? 'text-left max-w-3xl' : 'text-center max-w-3xl mx-auto';

  return (
    <Reveal className={`${alignment} ${className}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky-border bg-brand-sky-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-brand-sky">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold text-white leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">{subtitle}</p>
      )}
    </Reveal>
  );
}
