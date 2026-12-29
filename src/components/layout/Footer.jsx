import React from 'react';
import { Link } from 'react-router-dom';
import { Phone } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { BRAND_CONFIG, BRAND_NAME } from '../../config/brand';
import { FOOTER_COLUMNS } from '../../data/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#040D1A] text-slate-300 border-t border-surface-border">
      <div className="site-container py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo dark size="md" showTagline />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {BRAND_NAME} delivers EMI management software, digital activation keys, and
              policy-governed mobile device management for mobile retailers, distributors, and
              lending partners.
            </p>
            <div className="rounded-2xl border border-surface-border bg-brand-navy-card/70 p-4 text-xs text-slate-300 space-y-1.5 max-w-sm">
              <div className="font-semibold text-white">Partner Onboarding &amp; Inquiries</div>
              <div className="text-slate-400">{BRAND_CONFIG.CONTACT.WORKING_HOURS}</div>
              <a
                href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                className="inline-flex items-center gap-2 pt-0.5 text-sm font-bold text-white hover:text-brand-lime transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-brand-lime" />
                {BRAND_CONFIG.CONTACT.PHONE}
              </a>
              <div>
                <Link
                  to="/contact"
                  className="inline-block pt-1 font-semibold text-brand-lime hover:underline"
                >
                  Submit a Business Inquiry →
                </Link>
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                {col.title}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {col.links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-slate-400 hover:text-brand-lime transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-surface-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {BRAND_NAME}. All rights reserved. {BRAND_CONFIG.PRODUCT_DESCRIPTOR}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
              className="hover:text-brand-lime transition-colors"
            >
              {BRAND_CONFIG.CONTACT.PHONE}
            </a>
            <Link to="/contact" className="hover:text-brand-lime transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
