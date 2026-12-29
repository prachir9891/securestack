import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { PageTransition, Reveal } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogData';
import { BRAND_NAME } from '../config/brand';

const POSTS_PER_PAGE = 4;

export default function BlogListPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(1);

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

      <section className="bg-surface-canvas border-b border-surface-border py-14 sm:py-20 bg-grid-fintech">
        <div className="site-container">
          <SectionHeader
            eyebrow="Knowledge Center"
            title="Blogs &amp; Resources for Smartphone Financing"
            subtitle="Practical playbooks, product guides, and operational perspectives for retail stores, distributors, and lenders."
          />

          {/* Featured Article Banner */}
          <div className="mt-10 rounded-3xl border border-brand-sky-border bg-gradient-to-br from-brand-navy-card to-brand-navy-inset p-7 sm:p-10 text-white shadow-elevated grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-lime-soft border border-brand-lime-border px-3 py-1 text-xs font-bold text-brand-lime">
                <BookOpen className="h-3.5 w-3.5" /> Featured Article • {featuredPost.category}
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
                {featuredPost.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {featuredPost.excerpt}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-lime px-5 py-3 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
              >
                Read Featured Guide <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20 bg-surface-section">
        <div className="site-container space-y-8">
          {/* Search & Category Filter Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {BLOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-brand-lime text-brand-navy-dark font-bold'
                      : 'bg-brand-navy-card border border-surface-border text-slate-300 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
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
                className="w-full rounded-xl border border-surface-border bg-brand-navy-card pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-brand-sky focus:outline-none focus:ring-2 focus:ring-brand-sky/25"
              />
            </div>
          </div>

          {/* Articles Grid */}
          {paginatedPosts.length === 0 ? (
            <div className="rounded-3xl border border-surface-border bg-brand-navy-card p-10 text-center space-y-3">
              <p className="font-heading text-lg font-bold text-white">
                No articles match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-lime px-4 py-2 text-xs font-bold text-brand-navy-dark"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paginatedPosts.map((post, idx) => (
                <Reveal key={post.slug} delay={idx * 0.05}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="group h-full rounded-3xl border border-surface-border bg-brand-navy-card p-6 sm:p-7 shadow-soft hover:border-brand-sky hover:shadow-elevated hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="rounded-full bg-brand-sky-soft border border-brand-sky-border px-3 py-1 font-bold text-brand-sky">
                          {post.category}
                        </span>
                        <span className="text-slate-400 font-medium">
                          {post.publishedLabel} • {post.readTime}
                        </span>
                      </div>
                      <h3 className="mt-4 font-heading text-xl font-extrabold text-white group-hover:text-brand-sky transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-brand-lime">
                      Read Full Article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => setPage(pageNum)}
                    className={`h-10 w-10 rounded-xl text-sm font-bold transition-colors ${
                      safePage === pageNum
                        ? 'bg-brand-lime text-brand-navy-dark'
                        : 'bg-brand-navy-card border border-surface-border text-slate-300 hover:text-white'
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
