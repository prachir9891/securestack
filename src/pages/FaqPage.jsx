import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageSquare, Phone, Search, Sparkles } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import FaqAccordion from '../components/common/FaqAccordion';
import { AnimatedHeroWave, PageTransition, Reveal } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { FULL_FAQ_CATEGORIES } from '../data/companyData';
import { BRAND_CONFIG, BRAND_NAME } from '../config/brand';

export default function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const reduceMotion = useReducedMotion();

  const categoryTabs = ['All', ...FULL_FAQ_CATEGORIES.map((c) => c.category)];

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FULL_FAQ_CATEGORIES.filter(
      (group) => selectedCategory === 'All' || group.category === selectedCategory
    )
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            !q ||
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [selectedCategory, searchQuery]);

  return (
    <PageTransition>
      <PageMeta
        title="Frequently Asked Questions"
        description={`Find answers about ${BRAND_NAME} device registration, digital activation keys, EMI payment schedules, and partner onboarding.`}
      />

      {/* Dark Hero Banner with Search & Glow */}
      <section className="relative overflow-hidden bg-hero-gradient text-white pt-14 pb-16 sm:pt-20 sm:pb-24 border-b border-white/10">
        <motion.div
          animate={reduceMotion ? {} : { scale: [1, 1.08, 1], opacity: [0.16, 0.25, 0.16] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-brand-sky blur-3xl"
        />
        <AnimatedHeroWave />

        <div className="relative z-10 site-container text-center">
          <div className="max-w-3xl mx-auto space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-amber">
              <Sparkles className="h-3.5 w-3.5" />
              Knowledge &amp; Support
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Frequently Asked Questions
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Clear, transparent answers covering smartphone enrollment, digital activation keys,
              automated EMI reminders, and partner workflows.
            </p>

            {/* Live Search Bar */}
            <div className="pt-2 max-w-xl mx-auto relative">
              <Search className="h-5 w-5 text-brand-amber absolute left-4 top-1/2 -translate-y-1/2 mt-1" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions (e.g., keys, reminder, unlock, final EMI)..."
                aria-label="Search frequently asked questions"
                className="w-full rounded-full border border-white/20 bg-[#030D2E]/80 pl-12 pr-5 py-3.5 text-sm text-white placeholder:text-slate-400 shadow-elevated backdrop-blur-md focus:border-brand-amber focus:outline-none focus:ring-2 focus:ring-brand-amber/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Dark Interactive Q&A Directory */}
      <section className="py-14 sm:py-20 bg-[#030D2E] text-white min-h-[55vh]">
        <div className="site-container space-y-10">
          {/* Category Filter Pills with Animated Sliding Highlight */}
          <div className="flex flex-wrap justify-center gap-2">
            {categoryTabs.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors duration-200 ${
                    isSelected
                      ? 'text-brand-charcoal'
                      : 'border border-white/15 bg-white/5 text-slate-300 hover:border-brand-sky/50 hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="faq-cat-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-brand-amber -z-10 shadow-amber"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Filtered Q&A Sections */}
          <div className="max-w-4xl mx-auto space-y-12">
            <AnimatePresence mode="wait">
              {filteredGroups.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="rounded-3xl border border-white/15 bg-[#071A3E] p-10 text-center space-y-4"
                >
                  <p className="font-heading text-xl font-bold text-white">
                    No matching questions found for &ldquo;{searchQuery}&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('All');
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-5 py-2.5 text-xs font-extrabold text-brand-charcoal"
                  >
                    Reset Search &amp; Filters
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={`${selectedCategory}-${searchQuery}`}
                  initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-12"
                >
                  {filteredGroups.map((group) => (
                    <div key={group.category} className="space-y-5">
                      <div className="flex items-center justify-between border-b border-white/10 pb-3">
                        <div className="flex items-center gap-3">
                          <span className="h-2.5 w-2.5 rounded-full bg-brand-amber" />
                          <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-white">
                            {group.category}
                          </h2>
                        </div>
                        <span className="rounded-full bg-white/10 px-3 py-0.5 text-xs font-semibold text-brand-sky">
                          {group.items.length} {group.items.length === 1 ? 'Question' : 'Questions'}
                        </span>
                      </div>

                      <FaqAccordion items={group.items} dark showIndex />
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Still Have Questions Dark Support Card */}
            <Reveal>
              <div className="rounded-3xl border border-white/15 bg-gradient-to-br from-[#0A2B66] to-[#06183D] p-7 sm:p-9 shadow-elevated flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-xl">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-amber">
                    Direct Partner Desk
                  </span>
                  <h3 className="font-heading text-2xl font-extrabold text-white">
                    Still have a technical or onboarding question?
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Connect directly with our onboarding specialists for a live product demo or
                    custom distributor/lender walkthrough.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <a
                    href={`tel:${BRAND_CONFIG.CONTACT.PHONE}`}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-5 py-3 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    {BRAND_CONFIG.CONTACT.PHONE}
                  </a>
                  <a
                    href={`https://wa.me/91${BRAND_CONFIG.CONTACT.PHONE}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20 transition-colors"
                  >
                    <MessageSquare className="h-4 w-4 text-brand-amber" />
                    WhatsApp
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 rounded-full border border-brand-sky/40 bg-brand-sky/10 px-5 py-3 text-sm font-bold text-white hover:bg-brand-sky/20 transition-colors"
                  >
                    Contact Form <ArrowRight className="h-4 w-4 text-brand-amber" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
