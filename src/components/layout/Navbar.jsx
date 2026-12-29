import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import BrandLogo from '../common/BrandLogo';
import { HEADER_NAV } from '../../data/navigation';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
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
        setOpenDropdown(null);
        setMobileOpen(false);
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
    <header
      ref={navRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-surface-canvas/95 backdrop-blur-md border-b border-surface-border shadow-soft'
          : 'bg-surface-canvas/85 backdrop-blur-sm border-b border-surface-border/70'
      }`}
    >
      <div className="site-container">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-sky rounded-lg">
            <BrandLogo dark size="md" showTagline />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {HEADER_NAV.map((item) => {
              if (!item.children) {
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                        isActive
                          ? 'text-white bg-brand-navy-card border border-brand-sky-border'
                          : 'text-slate-300 hover:text-white hover:bg-white/5'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              const isDropdownOpen = openDropdown === item.label;
              const isChildActive = item.children.some((child) =>
                location.pathname.startsWith(child.path)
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
                    aria-expanded={isDropdownOpen}
                    onClick={() =>
                      setOpenDropdown(isDropdownOpen ? null : item.label)
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                      isChildActive || isDropdownOpen
                        ? 'text-white bg-brand-navy-card border border-brand-sky-border'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        isDropdownOpen ? 'rotate-180 text-brand-lime' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full pt-2 w-80"
                      >
                        <div className="rounded-2xl border border-surface-border bg-brand-navy-card p-2 shadow-elevated">
                          {item.children.map((child) => (
                            <NavLink
                              key={child.path}
                              to={child.path}
                              className={({ isActive }) =>
                                `block rounded-xl p-3 transition-colors duration-200 ${
                                  isActive
                                    ? 'bg-brand-navy-inset text-white'
                                    : 'hover:bg-white/5 text-slate-200'
                                }`
                              }
                            >
                              <div className="font-heading font-bold text-sm text-white flex items-center justify-between">
                                {child.label}
                                <ArrowRight className="h-3.5 w-3.5 text-brand-lime" />
                              </div>
                              <p className="mt-0.5 text-xs text-slate-400 leading-relaxed">
                                {child.description}
                              </p>
                            </NavLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/become-partner"
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-white border border-brand-sky-border bg-brand-sky-soft hover:bg-brand-sky/20 transition-colors duration-200"
            >
              Become a Partner
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-brand-navy-dark bg-brand-lime hover:bg-lime-400 shadow-glowLime transition-all duration-200 hover:-translate-y-0.5"
            >
              Request Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center rounded-xl border border-surface-border bg-brand-navy-card p-2.5 text-white hover:bg-brand-navy-inset"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-surface-border bg-surface-section"
          >
            <div className="px-4 py-5 space-y-2 max-h-[80vh] overflow-y-auto">
              {HEADER_NAV.map((item) => {
                if (!item.children) {
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `block rounded-xl px-4 py-3 text-sm font-semibold ${
                          isActive
                            ? 'bg-brand-navy-card text-white border border-brand-sky-border'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  );
                }

                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="rounded-xl border border-surface-border bg-brand-navy-card/60">
                    <button
                      type="button"
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-white"
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180 text-brand-lime' : ''}`}
                      />
                    </button>
                    {expanded && (
                      <div className="px-2 pb-2 space-y-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className="block rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-surface-border">
                <Link
                  to="/become-partner"
                  className="text-center rounded-xl border border-brand-sky-border bg-brand-sky-soft px-4 py-3 text-sm font-semibold text-white"
                >
                  Become a Partner
                </Link>
                <Link
                  to="/contact"
                  className="text-center rounded-xl bg-brand-lime px-4 py-3 text-sm font-bold text-brand-navy-dark"
                >
                  Request a Demo
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
