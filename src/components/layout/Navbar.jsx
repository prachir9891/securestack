import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  ChevronDown,
  Cpu,
  Handshake,
  Landmark,
  Layers,
  Menu,
  Phone,
  ShieldCheck,
  Smartphone,
  Store,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../../assets/logo.jpg';
import { BRAND_CONFIG, BRAND_NAME } from '../../config/brand';

const DESKTOP_MENUS = [
  { label: 'Home', path: '/' },
  { label: 'Platform', path: '/platform' },
  {
    label: 'Products',
    children: [
      {
        label: 'How It Works',
        path: '/how-it-works',
        description: 'End-to-end onboarding to final installment flow.',
        icon: Layers,
      },
      {
        label: 'Product Features',
        path: '/features',
        description: 'EMI locker policies, keys & automated reminders.',
        icon: ShieldCheck,
      },
      {
        label: 'Mobile Application',
        path: '/mobile-app',
        description: 'Fast Android counter app for retail teams.',
        icon: Smartphone,
      },
    ],
  },
  {
    label: 'Solutions',
    children: [
      {
        label: 'Distributor Solutions',
        path: '/solutions/distributors',
        description: 'Bulk digital key allocation & territory oversight.',
        icon: Building2,
      },
      {
        label: 'Retailer Solutions',
        path: '/solutions/retailers',
        description: 'Checkout enrollment & automated payment alerts.',
        icon: Store,
      },
      {
        label: 'NBFC & Lending Partners',
        path: '/solutions/nbfc-lenders',
        description: 'Portfolio tracking & policy governance.',
        icon: Landmark,
      },
      {
        label: 'Become a Partner',
        path: '/become-partner',
        description: 'White-label & business onboarding intake.',
        icon: Handshake,
      },
    ],
  },
  { label: 'Resources', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
];

const DRAWER_SECTIONS = [
  {
    heading: 'Products & Platform',
    links: [
      { label: 'Home', path: '/' },
      { label: 'Platform Overview', path: '/platform' },
      { label: 'How It Works', path: '/how-it-works' },
      { label: 'Product Features', path: '/features' },
      { label: 'Mobile Application', path: '/mobile-app' },
    ],
  },
  {
    heading: 'Solutions & Services',
    links: [
      { label: 'Distributor Solutions', path: '/solutions/distributors' },
      { label: 'Retailer Solutions', path: '/solutions/retailers' },
      { label: 'NBFC & Lending Partners', path: '/solutions/nbfc-lenders' },
      { label: 'Become a Partner', path: '/become-partner' },
    ],
  },
  {
    heading: 'Resources & Support',
    links: [
      { label: 'Blogs & Resources', path: '/blog' },
      { label: 'Frequently Asked Questions', path: '/faq' },
      { label: 'About Us', path: '/about' },
      { label: 'Contact Us', path: '/contact' },
    ],
  },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  return (
    <>
      <header
        ref={navRef}
        className={`sticky top-0 z-40 w-full bg-white transition-all duration-300 ${
          scrolled
            ? 'shadow-soft border-b border-slate-200'
            : 'border-b border-slate-200/80'
        }`}
      >
        {/* Top gradient accent bar */}
        <div className="h-1 w-full bg-gradient-to-r from-brand-deep via-brand-royal to-brand-amber" />

        <div className="relative z-10 site-container">
          <div className="flex h-20 sm:h-24 items-center justify-between gap-4">
            {/* Left: Large, Crisp & Seamless SecureStack Logo */}
            <Link
              to="/"
              className="group relative inline-flex items-center gap-3 rounded-2xl py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber shrink-0"
            >
              <div className="relative flex items-center">
                <img
                  src={logoImg}
                  alt={`${BRAND_NAME} — Protect, Manage, Simplify`}
                  className="h-10 sm:h-12 lg:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-0.5 left-2 right-2 h-0.5 rounded-full bg-gradient-to-r from-brand-royal via-brand-amber to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                />
              </div>
              <span className="hidden 2xl:inline-block h-8 w-0.5 rounded-full bg-gradient-to-b from-brand-amber to-brand-royal" />
              <span className="hidden 2xl:inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 text-[11px] font-bold text-brand-deep">
                <Cpu className="h-3.5 w-3.5 text-brand-amber" />
                EMI &amp; MDM Suite
              </span>
            </Link>

            {/* Center: Sleek Pill Navigation (Desktop) */}
            <nav
              aria-label="Main Navigation"
              className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/90 bg-surface-canvas px-2 py-1.5 shadow-2xs"
            >
              {DESKTOP_MENUS.map((item) => {
                if (!item.children) {
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                          isActive
                            ? 'bg-brand-deep text-white shadow-sm'
                            : 'text-brand-charcoal hover:text-brand-royal hover:bg-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                }

                const isOpen = openDropdown === item.label;
                const isChildActive = item.children.some((c) =>
                  location.pathname.startsWith(c.path)
                );

                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                        isChildActive || isOpen
                          ? 'bg-brand-deep text-white shadow-sm'
                          : 'text-brand-charcoal hover:text-brand-royal hover:bg-white'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-brand-amber' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full pt-3 w-80"
                        >
                          <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-elevated">
                            {item.children.map((child) => {
                              const ChildIcon = child.icon;
                              return (
                                <NavLink
                                  key={child.path}
                                  to={child.path}
                                  className={({ isActive }) =>
                                    `flex items-start gap-3 rounded-xl p-3 transition-colors duration-150 ${
                                      isActive
                                        ? 'bg-blue-50/90 text-brand-deep'
                                        : 'hover:bg-surface-canvas text-brand-charcoal'
                                    }`
                                  }
                                >
                                  <div className="mt-0.5 h-8 w-8 rounded-lg bg-brand-deep text-brand-amber flex items-center justify-center shrink-0">
                                    <ChildIcon className="h-4 w-4" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="font-heading font-bold text-sm text-brand-deep flex items-center justify-between">
                                      <span>{child.label}</span>
                                      <ArrowRight className="h-3.5 w-3.5 text-brand-amber" />
                                    </div>
                                    <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                                      {child.description}
                                    </p>
                                  </div>
                                </NavLink>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Right: Phone Chip + Amber CTA + Drawer Trigger */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <a
                href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                className="hidden 2xl:inline-flex items-center gap-2 rounded-full border border-slate-200 bg-surface-canvas px-3.5 py-2 text-xs font-bold text-brand-deep hover:border-brand-royal transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-brand-amber" />
                {BRAND_CONFIG.CONTACT.PHONE}
              </a>

              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand-amber px-5 py-2.5 text-xs sm:text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all duration-200 hover:-translate-y-0.5"
              >
                Request Demo
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open full navigation menu"
                aria-expanded={drawerOpen}
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 text-brand-deep hover:border-brand-royal hover:bg-surface-canvas transition-colors"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-brand-deep/60 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Slide-over navigation"
              className="relative z-10 w-full max-w-sm bg-white h-full shadow-elevated flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
                  <img
                    src={logoImg}
                    alt={`${BRAND_NAME} — Protect, Manage, Simplify`}
                    className="h-9 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-xl border border-slate-200 p-2 text-brand-deep hover:bg-slate-100"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {DRAWER_SECTIONS.map((group) => (
                    <div key={group.heading} className="space-y-2">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-brand-royal">
                        {group.heading}
                      </div>
                      <nav className="space-y-1">
                        {group.links.map((item) => (
                          <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                              `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                                isActive
                                  ? 'bg-brand-deep text-white'
                                  : 'text-brand-charcoal hover:bg-slate-100'
                              }`
                            }
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                          </NavLink>
                        ))}
                      </nav>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 border-t border-slate-200 bg-surface-canvas space-y-3">
                <a
                  href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-brand-deep hover:border-brand-royal"
                >
                  <Phone className="h-4 w-4 text-brand-amber" />
                  Call {BRAND_CONFIG.CONTACT.PHONE}
                </a>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-amber px-4 py-3 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover"
                >
                  Contact Us / Request Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
