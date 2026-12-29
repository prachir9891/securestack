import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import PageMeta from '../components/common/PageMeta';
import { PageTransition } from '../components/common/MotionPrimitives';
import CtaBanner from '../components/common/CtaBanner';
import { BLOG_POSTS } from '../data/blogData';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <PageTransition>
        <PageMeta title="Article Not Found" />
        <section className="py-24 px-4 text-center max-w-xl mx-auto space-y-5">
          <h1 className="font-heading text-3xl font-extrabold text-brand-deep">
            Article Not Found
          </h1>
          <p className="text-slate-600">
            The resource you requested is unavailable or its link may have changed.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-brand-amber px-6 py-3 text-sm font-extrabold text-brand-charcoal"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blogs &amp; Resources
          </Link>
        </section>
      </PageTransition>
    );
  }

  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <PageTransition>
      <PageMeta title={post.title} description={post.excerpt} />

      <article className="bg-white border-b border-slate-200 py-14 sm:py-20">
        <div className="site-container max-w-4xl mx-auto">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-royal hover:text-brand-deep"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blogs &amp; Resources
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 border border-blue-200 px-3 py-1 font-bold text-brand-royal">
              <BookOpen className="h-3.5 w-3.5" />
              {post.category}
            </span>
            <span className="text-slate-500 font-semibold">
              {post.publishedLabel} • {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl sm:text-4xl font-extrabold text-brand-deep leading-tight">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed border-b border-slate-100 pb-8">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading} className="space-y-3">
                <h2 className="font-heading text-2xl font-extrabold text-brand-deep">
                  {sec.heading}
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">{sec.body}</p>
              </section>
            ))}
          </div>
        </div>
      </article>

      <section className="py-14 sm:py-16 bg-surface-canvas">
        <div className="site-container">
          <h2 className="font-heading text-2xl font-extrabold text-brand-deep mb-6">
            Continue Reading
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft hover:border-brand-royal hover:shadow-elevated transition-all duration-200"
              >
                <span className="text-xs font-bold text-brand-royal">{item.category}</span>
                <h3 className="mt-2 font-heading text-lg font-extrabold text-brand-deep">
                  {item.title}
                </h3>
                <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-deep">
                  Read Article <ArrowRight className="h-4 w-4 text-brand-amber" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageTransition>
  );
}
