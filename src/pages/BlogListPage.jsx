import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
  Store,
  TrendingUp,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import {
  AnimatedHeroWave,
  PageTransition,
  Tilt3DCard,
} from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogData';
import { BRAND_NAME } from '../config/brand';

const POSTS_PER_PAGE = 4;

const CATEGORY_VISUALS = {
  'Device Management': {
    headerBg: 'bg-gradient-to-br from-[#030D2E] via-[#062563] to-[#0A4DA2] text-white',
    pill: 'bg-brand-amber text-brand-charcoal',
    metaText: 'text-slate-200',
    Icon: ShieldCheck,
  },
  'Distribution Strategy': {
    headerBg: 'bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100 text-brand-deep',
    pill: 'bg-brand-deep text-white',
    metaText: 'text-slate-600',
    Icon: Layers,
  },
  'Retail Operations': {
    headerBg: 'bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 text-brand-deep',
    pill: 'bg-brand-amber text-brand-charcoal',
    metaText: 'text-slate-600',
    Icon: Store,
  },
  'Lending & Governance': {
    headerBg: 'bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 text-brand-deep',
    pill: 'bg-brand-royal text-white',
    metaText: 'text-slate-600',
    Icon: TrendingUp,
  },
};

export default function BlogListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(1);
  const reduceMotion = useReducedMotion();

  const featuredPost = BLOG_POSTS[0];

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  return (
    <PageTransition>
      <PageMeta
        title="Blogs & Resources | Smartphone Financing Insights"
        description={`Read original guides on EMI locker apps, distributor networks, automated payment reminders, and responsible mobile financing from ${BRAND_NAME}.`}
      />

      <section className="relative overflow-hidden bg-hero-gradient text-white py-14 sm:py-20">
        <AnimatedHeroWave />
        <div className="relative z-10 site-container">
          <SectionHeader
            dark
            eyebrow="Knowledge Center"
            title="Blogs &amp; Resources for Smartphone Financing"
            subtitle="Practical playbooks, product guides, and operational perspectives for retail stores, distributors, and lenders."
          />

          <div className="mt-10">
            <Tilt3DCard maxTilt={2.5}>
              <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 backdrop-blur-md p-7 sm:p-10 text-white shadow-elevated grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-brand-amber/15 blur-2xl" />

                <div className="lg:col-span-8 space-y-3 relative z-10">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-amber px-3 py-1 text-xs font-extrabold text-brand-charcoal shadow-amber">
                      <Sparkles className="h-3.5 w-3.5" /> Featured Article • {featuredPost.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300">
                      <Clock className="h-3.5 w-3.5 text-brand-amber" />
                      {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                    {featuredPost.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="lg:col-span-4 flex lg:justify-end relative z-10">
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="group/btn inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3.5 text-sm font-extrabold text-brand-charcoal shadow-amber hover:bg-brand-amber-hover transition-all duration-200 hover:-translate-y-0.5"
                  >
                    Read Featured Guide
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-surface-canvas">
        <div className="site-container space-y-8">
          {/* Animated Category Filter Pills + Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-colors ${
                      active
                        ? 'text-white'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-royal hover:text-brand-deep'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="blog-cat-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-brand-deep shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search articles..."
                aria-label="Search blog articles"
                className="w-full rounded-full border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-brand-charcoal placeholder:text-slate-400 focus:border-brand-royal focus:outline-none focus:ring-2 focus:ring-brand-royal/20"
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {paginatedPosts.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="rounded-3xl border border-slate-200 bg-white p-10 text-center space-y-3"
              >
                <p className="font-heading text-lg font-bold text-brand-deep">
                  No articles match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-5 py-2 text-xs font-extrabold text-brand-charcoal"
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${selectedCategory}-${safePage}-${searchQuery}`}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {paginatedPosts.map((post, idx) => {
                  const visual =
                    CATEGORY_VISUALS[post.category] || CATEGORY_VISUALS['Device Management'];
                  const CatIcon = visual.Icon || BookOpen;
                  const numLabel = String((safePage - 1) * POSTS_PER_PAGE + idx + 1).padStart(
                    2,
                    '0'
                  );

                  return (
                    <motion.div
                      key={post.slug}
                      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.06 }}
                      className="h-full"
                    >
                      <Tilt3DCard maxTilt={3.5}>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="group relative h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft hover:border-brand-royal/60 hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col"
                        >
                          {/* Top Illustrated Editorial Cover Strip */}
                          <div
                            className={`relative h-40 p-6 flex flex-col justify-between overflow-hidden border-b border-slate-100 ${visual.headerBg}`}
                          >
                            {/* Subtle floating background icon watermark */}
                            <CatIcon
                              aria-hidden="true"
                              className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 opacity-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                            />

                            <div className="relative z-10 flex items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${visual.pill}`}
                              >
                                <CatIcon className="h-3.5 w-3.5" />
                                {post.category}
                              </span>
                              <span
                                className={`text-xs font-extrabold opacity-70 ${visual.metaText}`}
                              >
                                #{numLabel}
                              </span>
                            </div>

                            <div
                              className={`relative z-10 flex items-center gap-3 text-xs font-semibold ${visual.metaText}`}
                            >
                              <span>{post.publishedLabel}</span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3.5 w-3.5" />
                                {post.readTime}
                              </span>
                            </div>
                          </div>

                          {/* Article Body */}
                          <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                            <div>
                              <h3 className="font-heading text-xl font-extrabold text-brand-deep group-hover:text-brand-royal transition-colors leading-snug">
                                {post.title}
                              </h3>
                              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                                {post.excerpt}
                              </p>
                            </div>

                            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                              <span className="inline-flex items-center gap-2 rounded-full bg-surface-canvas border border-slate-200 px-4 py-1.5 text-xs font-extrabold text-brand-deep group-hover:bg-brand-amber group-hover:border-brand-amber group-hover:text-brand-charcoal transition-colors">
                                Read Full Article
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                              </span>
                              <span className="text-[11px] font-semibold text-slate-400">
                                {BRAND_NAME} Guide
                              </span>
                            </div>
                          </div>
                        </Link>
                      </Tilt3DCard>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`h-10 w-10 rounded-full text-sm font-bold transition-all ${
                      safePage === pageNum
                        ? 'bg-brand-amber text-brand-charcoal shadow-amber'
                        : 'bg-white border border-slate-200 text-slate-600 hover:border-brand-royal hover:text-brand-deep'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
