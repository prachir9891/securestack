import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MessageSquare, Phone, ShieldCheck } from 'lucide-react';
import logoImg from '../../assets/logo.jpg';
import { BRAND_CONFIG, BRAND_NAME } from '../../config/brand';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full overflow-hidden bg-[#030D2E] text-slate-300 border-t border-white/10">
      {/* Top gradient accent stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-brand-amber via-brand-royal to-brand-amber" />

      {/* Subtle ambient glows & decorative corner wave */}
      <div className="pointer-events-none absolute -top-24 left-10 h-72 w-72 rounded-full bg-brand-royal/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-72 w-72 rounded-full bg-brand-amber/10 blur-3xl" />
      <svg
        viewBox="0 0 500 180"
        className="pointer-events-none absolute right-0 top-0 h-44 w-96 opacity-15"
        aria-hidden="true"
      >
        <path d="M500 0 H120 C240 65, 370 95, 500 165 Z" fill="#0A4DA2" />
        <path d="M500 0 H250 C330 45, 415 70, 500 115 Z" fill="#FF9E00" />
      </svg>

      <div className="relative z-10 site-container py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Showcase Column: Big Attractive Brand Logo Image */}
          <div className="lg:col-span-5 space-y-6">
            <Link
              to="/"
              className="group block w-full max-w-[430px] relative rounded-3xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
            >
              <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-brand-amber/45 via-brand-royal/45 to-brand-sky/40 blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative overflow-hidden rounded-3xl bg-white px-5 py-4 sm:px-7 sm:py-5 shadow-elevated border border-white/40 transition-transform duration-300 group-hover:-translate-y-1">
                <img
                  src={logoImg}
                  alt={`${BRAND_NAME} — Protect, Manage, Simplify`}
                  className="w-full h-auto max-h-28 sm:max-h-32 object-contain"
                />
              </div>
            </Link>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
              {BRAND_NAME} powers modern smartphone financing networks with digital activation
              keys, automated EMI payment reminders, and authorized mobile device management.
            </p>

            <div className="flex flex-wrap gap-2">
              {['EMI Locker MDM', 'Digital Activation Keys', 'White-Label Ready'].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-amber" />
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* Right 3 Balanced Columns: Products, Services, Contact */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:pt-2">
            {/* Column 1: Products */}
            <div className="space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-amber" />
                Products
              </h3>
              <ul className="space-y-3 text-sm">
                {[
                  { label: 'Platform Overview', path: '/platform' },
                  { label: 'EMI Locker & Features', path: '/features' },
                  { label: 'Retailer Mobile App', path: '/mobile-app' },
                  { label: 'How It Works', path: '/how-it-works' },
                  { label: 'Blogs & Resources', path: '/blog' },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-brand-amber transition-colors"
                    >
                      <span className="h-1 w-1 rounded-full bg-slate-500 group-hover:bg-brand-amber transition-colors" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Services */}
            <div className="space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-sky" />
                Services
              </h3>
              <ul className="space-y-3 text-sm">
                {[
                  { label: 'Distributor Solutions', path: '/solutions/distributors' },
                  { label: 'Retailer Solutions', path: '/solutions/retailers' },
                  { label: 'NBFC & Lending Partners', path: '/solutions/nbfc-lenders' },
                  { label: 'Become a Partner', path: '/become-partner' },
                  { label: 'About Us', path: '/about' },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-brand-amber transition-colors"
                    >
                      <span className="h-1 w-1 rounded-full bg-slate-500 group-hover:bg-brand-amber transition-colors" />
                      <span>{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Contact */}
            <div className="space-y-4">
              <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-amber" />
                Contact
              </h3>

              <div className="rounded-2xl border border-white/15 bg-white/5 p-4 space-y-3.5 backdrop-blur-sm">
                <a
                  href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                  className="flex items-center gap-2.5 text-base font-extrabold text-white hover:text-brand-amber transition-colors"
                >
                  <span className="h-8 w-8 rounded-xl bg-brand-amber text-brand-charcoal flex items-center justify-center shrink-0 shadow-amber">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{BRAND_CONFIG.CONTACT.PHONE}</span>
                </a>

                <a
                  href={`https://wa.me/91${BRAND_CONFIG.CONTACT.PHONE}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-xs font-semibold text-slate-200 hover:text-brand-amber transition-colors"
                >
                  <MessageSquare className="h-4 w-4 text-brand-amber shrink-0" />
                  <span>WhatsApp Business Desk</span>
                </a>

                <div className="flex items-start gap-2.5 text-xs text-slate-400">
                  <Clock className="h-4 w-4 text-brand-sky shrink-0 mt-0.5" />
                  <span>{BRAND_CONFIG.CONTACT.WORKING_HOURS}</span>
                </div>

                <Link
                  to="/contact"
                  className="group w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-amber px-4 py-2.5 text-xs font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all"
                >
                  Request Demo
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Quick Links Bar */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {BRAND_NAME}. All rights reserved. {BRAND_CONFIG.PRODUCT_DESCRIPTOR}.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <span>Disclaimer: Software tools support consented financing policies.</span>
            <Link to="/faq" className="hover:text-brand-amber transition-colors font-semibold">
              FAQs
            </Link>
            <Link to="/contact" className="hover:text-brand-amber transition-colors font-semibold">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
