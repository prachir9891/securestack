import React from 'react';
import { BRAND_CONFIG } from '../../config/brand';

export default function BrandLogo({ dark = false, showTagline = true, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';
  const titleSize =
    size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl';

  const isDefaultName = BRAND_CONFIG.BRAND_NAME === 'SecureStack';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      {/* Vector mark faithfully matched to the SecureStack hexagonal keyhole logo */}
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        {/* Upper-left interlocking deep navy fold */}
        <path
          d="M32 5L53 17.2V28.4L43.5 22.9V20.5L32 13.8L18.5 21.6V32.8L11 28.4V17.2L32 5Z"
          fill={dark ? '#FFFFFF' : '#030D2E'}
        />
        {/* Royal blue fold highlight */}
        <path d="M32 13.8L48.5 23.3L43.5 28.4L32 21.7V13.8Z" fill="#0A4DA2" />
        {/* Lower-right interlocking amber-orange fold */}
        <path
          d="M32 59L11 46.8V35.6L20.5 41.1V43.5L32 50.2L45.5 42.4V31.2L53 35.6V46.8L32 59Z"
          fill="#FF9E00"
        />
        {/* Center keyhole */}
        <circle cx="32" cy="29.5" r="3.9" fill={dark ? '#FFFFFF' : '#030D2E'} />
        <path d="M29.6 32.5H34.4L35.6 39.8H28.4L29.6 32.5Z" fill={dark ? '#FFFFFF' : '#030D2E'} />
      </svg>

      <div className="flex flex-col leading-none">
        <span className={`font-heading font-extrabold tracking-tight ${titleSize}`}>
          {isDefaultName ? (
            <>
              <span className={dark ? 'text-white' : 'text-brand-deep'}>
                {BRAND_CONFIG.BRAND_PREFIX}
              </span>
              <span className="text-brand-amber">{BRAND_CONFIG.BRAND_SUFFIX}</span>
            </>
          ) : (
            <span className={dark ? 'text-white' : 'text-brand-deep'}>
              {BRAND_CONFIG.BRAND_NAME}
            </span>
          )}
        </span>

        {showTagline && (
          <span
            className={`mt-0.5 text-[10px] sm:text-[11px] font-semibold tracking-wide flex items-center gap-1 ${
              dark ? 'text-slate-300' : 'text-brand-deep'
            }`}
          >
            <span>Protect</span>
            <span className="inline-block h-1 w-1 rounded-full bg-brand-amber" />
            <span>Manage</span>
            <span className="inline-block h-1 w-1 rounded-full bg-brand-amber" />
            <span>Simplify</span>
          </span>
        )}
      </div>
    </div>
  );
}
