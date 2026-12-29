import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  DatabaseZap,
  FileCheck2,
  KeyRound,
  Landmark,
  LockKeyhole,
  Network,
  PlugZap,
  ShieldCheck,
  Store,
  UserCheck,
} from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import SectionHeader from '../components/common/SectionHeader';
import { Reveal, Tilt3DCard } from '../components/common/MotionPrimitives';
import HeroLogoVisual from '../components/interactive/HeroLogoVisual';
import EcosystemDiagram from '../components/interactive/EcosystemDiagram';
import WorkspaceShowcase from '../components/interactive/WorkspaceShowcase';
import CtaBanner from '../components/common/CtaBanner';
import {
  CAPABILITIES_BENTO,
  ECOSYSTEM_DATA,
  HERO_CONTENT,
  SECURITY_CONTROLS,
  SOLUTIONS_PREVIEW,
  WORKSPACE_SCREENS,
} from '../data/homeData';
import { BLOG_POSTS } from '../data/blogData';
import { BRAND_NAME } from '../config/brand';

const ICON_MAP = {
  Network,
  KeyRound,
  CalendarClock,
  BellRing,
  ShieldCheck,
  BarChart3,
  UserCheck,
  FileCheck2,
  LockKeyhole,
  ClipboardList,
  DatabaseZap,
  PlugZap,
};

const SOLUTION_ICONS = {
  distributors: Building2,
  retailers: Store,
  lenders: Landmark,
};

export default function HomePage() {
  const reduceMotion = useReducedMotion();
  const featuredBlogs = BLOG_POSTS.slice(0, 3);
  const heroHexRef = useRef(null);

  useEffect(() => {
    if (reduceMotion || !heroHexRef.current) return;
    const ctx = gsap.context(() => {
      gsap.to(heroHexRef.current, {
        rotate: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });
    });
    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <>
      <PageMeta
        title="EMI Locker, Mobile Device Management & Financing Platform"
        description={`${BRAND_NAME} brings installment management, digital activation keys, automated payment reminders, and authorized mobile device management together for distributors, retailers, and lenders.`}
      />

      {/* SECTION 1: HERO (Full Width Dark Mode Editorial Split Layout + Animated Logo Visual) */}
      <section className="relative overflow-hidden bg-surface-canvas pt-12 pb-16 sm:pt-18 sm:pb-24 border-b border-surface-border">
        <div className="absolute inset-0 bg-grid-fintech opacity-80 pointer-events-none" />
        <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-brand-sky/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-brand-lime/10 blur-3xl" />

        <div className="relative z-10 site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-wrap items-center gap-3"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-sky-border bg-brand-sky-soft px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-sky">
                  <svg
                    ref={heroHexRef}
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M12 2L20.5 7V11.5L17 9.5V8.3L12 5.4L6.8 8.4V13L3.5 11.1V7L12 2Z" fill="#FFFFFF" />
                    <path d="M12 5.4L18.5 9.2L17 11.4L12 8.5V5.4Z" fill="#58A7E6" />
                    <path d="M12 22L3.5 17V12.5L7 14.5V15.7L12 18.6L17.2 15.6V11L20.5 12.9V17L12 22Z" fill="#80C327" />
                  </svg>
                  {HERO_CONTENT.badge}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-lime-soft border border-brand-lime-border px-3 py-1 text-[11px] font-bold text-brand-lime">
                  Protect • Manage • Simplify
                </span>
              </motion.div>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.08 }}
                className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1]"
              >
                {HERO_CONTENT.headline}
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.16 }}
                className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
              >
                {HERO_CONTENT.description}
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                className="flex flex-col sm:flex-row gap-3.5 pt-1"
              >
                <Link
                  to={HERO_CONTENT.primaryCta.path}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-lime px-6 py-3.5 text-sm sm:text-base font-bold text-brand-navy-dark shadow-glowLime transition-all duration-300 hover:bg-lime-400 hover:-translate-y-0.5"
                >
                  {HERO_CONTENT.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={HERO_CONTENT.secondaryCta.path}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-sky-border bg-brand-sky-soft px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-all duration-300 hover:bg-brand-sky/20"
                >
                  {HERO_CONTENT.secondaryCta.label}
                </Link>
              </motion.div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.32 }}
                className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-surface-border text-xs font-semibold text-slate-300 max-w-2xl"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-lime shrink-0" />
                  <span>Digital Activation Keys</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-lime shrink-0" />
                  <span>Automated EMI Alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-brand-lime shrink-0" />
                  <span>Role-Based Governance</span>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-5">
              <HeroLogoVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PLATFORM CAPABILITIES (Dark Mode Editorial Bento Grid) */}
      <section className="py-16 sm:py-24 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow={CAPABILITIES_BENTO.eyebrow}
            title={CAPABILITIES_BENTO.heading}
            subtitle={CAPABILITIES_BENTO.subheading}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CAPABILITIES_BENTO.cards.map((card, idx) => {
              const Icon = ICON_MAP[card.icon] || ShieldCheck;
              const isDarkAccent = card.variant === 'dark-navy';
              const isWide = card.span.includes('lg:col-span-2');

              const cardSurface = isDarkAccent
                ? 'bg-gradient-to-br from-brand-navy-inset to-brand-navy-dark border-brand-lime-border'
                : card.variant === 'sky-glass'
                ? 'bg-gradient-to-br from-brand-navy-card to-brand-navy-inset/90 border-brand-sky-border'
                : card.variant === 'lime-glass'
                ? 'bg-gradient-to-br from-brand-navy-card to-brand-navy-inset/80 border-brand-lime-border'
                : 'bg-brand-navy-card border-surface-border';

              const topBar =
                card.variant === 'wide-navy-accent' || isDarkAccent
                  ? 'from-white via-brand-sky to-brand-lime'
                  : card.variant === 'wide-sky-accent' || card.variant === 'sky-glass'
                  ? 'from-brand-sky via-brand-lime to-white'
                  : 'from-brand-lime via-brand-sky to-white';

              return (
                <Reveal key={card.id} delay={idx * 0.06} className={card.span}>
                  <Tilt3DCard maxTilt={3.5}>
                    <div
                      className={`group relative h-full overflow-hidden rounded-3xl border shadow-soft hover:shadow-elevated hover:border-brand-sky transition-all duration-300 flex flex-col justify-between ${cardSurface}`}
                    >
                      {/* Animated Brand Gradient Top Ribbon */}
                      <div
                        className={`h-1.5 w-full bg-gradient-to-r ${topBar} opacity-85 group-hover:opacity-100 transition-opacity`}
                      />

                      {/* Subtle Rotating Logo Hexagon Watermark on Hover */}
                      <svg
                        viewBox="0 0 64 64"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-6 -bottom-6 h-32 w-32 opacity-10 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110"
                      >
                        <path d="M32 5L53 17.2V28.4L43.5 22.9V20.5L32 13.8L18.5 21.6V32.8L11 28.4V17.2L32 5Z" fill="#58A7E6" />
                        <path d="M32 59L11 46.8V35.6L20.5 41.1V43.5L32 50.2L45.5 42.4V31.2L53 35.6V46.8L32 59Z" fill="#80C327" />
                      </svg>

                      <div className="relative z-10 p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
                        <div
                          className={
                            isWide && card.miniWidget
                              ? 'grid grid-cols-1 sm:grid-cols-12 gap-5 items-center'
                              : ''
                          }
                        >
                          <div className={isWide && card.miniWidget ? 'sm:col-span-7' : ''}>
                            <div className="flex items-center justify-between gap-3">
                              <div
                                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 ${
                                  card.variant.includes('lime') || isDarkAccent
                                    ? 'bg-brand-lime-soft text-brand-lime border border-brand-lime-border'
                                    : 'bg-brand-sky-soft text-brand-sky border border-brand-sky-border'
                                }`}
                              >
                                <Icon className="h-6 w-6" />
                              </div>

                              <span className="rounded-full px-3 py-1 text-[11px] font-bold tracking-wide bg-surface-canvas text-brand-sky border border-surface-border">
                                {card.tag}
                              </span>
                            </div>

                            <h3 className="mt-5 font-heading text-xl font-extrabold text-white">
                              {card.title}
                            </h3>
                            <p className="mt-2.5 text-sm sm:text-base text-slate-300 leading-relaxed">
                              {card.description}
                            </p>
                          </div>

                          {/* Wide Card Mini Telemetry Preview */}
                          {isWide && card.miniWidget && (
                            <div className="sm:col-span-5 rounded-2xl border border-surface-border bg-surface-canvas/90 p-4 space-y-2.5">
                              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-brand-sky">
                                <span>{card.miniWidget.label}</span>
                                <span className="h-2 w-2 rounded-full bg-brand-lime animate-pulse" />
                              </div>
                              <div className="space-y-2">
                                {card.miniWidget.items.map((item, itemIdx) => (
                                  <div
                                    key={item}
                                    className="flex items-center justify-between rounded-xl bg-brand-navy-card border border-surface-border px-3 py-2 text-xs font-semibold text-white"
                                  >
                                    <span>{item}</span>
                                    <span
                                      className={`h-2 w-2 rounded-full ${
                                        itemIdx === 0
                                          ? 'bg-white'
                                          : itemIdx === 1
                                          ? 'bg-brand-sky'
                                          : 'bg-brand-lime'
                                      }`}
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="pt-4 border-t border-surface-border text-xs font-semibold text-slate-300 flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-brand-lime shrink-0" />
                          <span>{card.highlight}</span>
                        </div>
                      </div>
                    </div>
                  </Tilt3DCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: BUSINESS ECOSYSTEM */}
      <section className="py-16 sm:py-24 bg-surface-canvas border-y border-surface-border">
        <div className="site-container">
          <SectionHeader
            eyebrow={ECOSYSTEM_DATA.eyebrow}
            title={ECOSYSTEM_DATA.heading}
            subtitle={ECOSYSTEM_DATA.subheading}
          />
          <div className="mt-12">
            <EcosystemDiagram />
          </div>
        </div>
      </section>

      {/* SECTION 4: DISTRIBUTOR, RETAILER & LENDER SOLUTIONS */}
      <section className="py-16 sm:py-24 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow={SOLUTIONS_PREVIEW.eyebrow}
            title={SOLUTIONS_PREVIEW.heading}
            subtitle={SOLUTIONS_PREVIEW.subheading}
          />

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SOLUTIONS_PREVIEW.items.map((item, idx) => {
              const Icon = SOLUTION_ICONS[item.id] || Building2;
              const topStripe =
                item.accent === 'lime'
                  ? 'from-brand-lime to-brand-sky'
                  : item.accent === 'sky'
                  ? 'from-brand-sky to-white'
                  : 'from-white to-brand-sky';

              return (
                <Reveal key={item.id} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl border border-surface-border bg-brand-navy-card overflow-hidden shadow-soft hover:shadow-elevated hover:border-brand-sky hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className={`h-2 w-full bg-gradient-to-r ${topStripe}`} />
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-brand-sky">
                            {item.role}
                          </span>
                          <div className="h-10 w-10 rounded-xl bg-surface-canvas border border-surface-border flex items-center justify-center text-brand-lime shadow-sm">
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>

                        <h3 className="mt-3 font-heading text-2xl font-extrabold text-white">
                          {item.title}
                        </h3>

                        <div className="mt-4 rounded-2xl bg-surface-canvas border border-surface-border p-3.5 text-xs sm:text-sm text-slate-300">
                          <span className="block text-[11px] font-bold uppercase text-brand-sky mb-1">
                            Operational Challenge
                          </span>
                          {item.challenge}
                        </div>

                        <ul className="mt-4 space-y-2.5">
                          {item.capabilities.map((cap) => (
                            <li key={cap} className="flex items-start gap-2 text-sm text-slate-200">
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-lime mt-0.5" />
                              <span>{cap}</span>
                            </li>
                          ))}
                        </ul>

                        <p className="mt-4 text-xs sm:text-sm font-semibold text-brand-lime bg-brand-lime-soft border border-brand-lime-border rounded-xl px-3.5 py-2.5">
                          {item.benefit}
                        </p>
                      </div>

                      <Link
                        to={item.path}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-lime px-4 py-3 text-sm font-bold text-brand-navy-dark hover:bg-lime-400 transition-colors"
                      >
                        {item.ctaLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: PRODUCT EXPERIENCE (7-Tab Workspace Preview) */}
      <section className="py-16 sm:py-24 bg-surface-canvas border-y border-surface-border">
        <div className="site-container">
          <SectionHeader
            eyebrow={WORKSPACE_SCREENS.eyebrow}
            title={WORKSPACE_SCREENS.heading}
            subtitle={WORKSPACE_SCREENS.subheading}
          />
          <div className="mt-12">
            <WorkspaceShowcase />
          </div>
        </div>
      </section>

      {/* SECTION 6: SECURITY & TRUST */}
      <section className="py-16 sm:py-24 bg-surface-section">
        <div className="site-container">
          <SectionHeader
            eyebrow={SECURITY_CONTROLS.eyebrow}
            title={SECURITY_CONTROLS.heading}
            subtitle={SECURITY_CONTROLS.subheading}
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SECURITY_CONTROLS.items.map((item, idx) => {
              const Icon = ICON_MAP[item.icon] || ShieldCheck;
              const isProposed = item.status.toLowerCase().includes('proposed');
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-surface-border bg-brand-navy-card p-6 hover:border-brand-sky hover:shadow-soft transition-all duration-300">
                    <div className="flex items-center justify-between gap-2">
                      <div className="h-10 w-10 rounded-xl bg-surface-canvas border border-surface-border text-brand-lime flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${
                          isProposed
                            ? 'bg-brand-sky-soft text-brand-sky border-brand-sky-border'
                            : 'bg-brand-lime-soft text-brand-lime border-brand-lime-border'
                        }`}
                      >
                        {item.status}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: RESOURCES (3 Original Blog Cards) */}
      <section className="py-16 sm:py-24 bg-surface-canvas border-t border-surface-border">
        <div className="site-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeader
              align="left"
              eyebrow="Resources & Guides"
              title="Practical Knowledge for Modern Mobile Financing"
              subtitle="Field-tested insights on smartphone financing workflows, distributor coordination, and responsible EMI communication."
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-brand-lime hover:text-lime-300 shrink-0"
            >
              View All Articles
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredBlogs.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.06}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group h-full rounded-3xl border border-surface-border bg-brand-navy-card overflow-hidden shadow-soft hover:shadow-elevated hover:border-brand-sky hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div
                    className={`h-36 p-5 flex flex-col justify-between border-b border-surface-border ${
                      post.coverAccent === 'lime'
                        ? 'bg-gradient-to-br from-brand-navy-inset to-brand-lime/20'
                        : post.coverAccent === 'sky'
                        ? 'bg-gradient-to-br from-brand-navy-inset to-brand-sky/20'
                        : 'bg-gradient-to-br from-brand-navy to-brand-navy-dark'
                    }`}
                  >
                    <span className="self-start rounded-full px-3 py-1 text-[11px] font-bold bg-surface-canvas text-brand-lime border border-brand-lime-border">
                      {post.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-300">
                      {post.publishedLabel} • {post.readTime}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-heading text-lg font-extrabold text-white group-hover:text-brand-sky transition-colors">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-brand-lime">
                      Read Article
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaBanner />
    </>
  );
}
