import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import ScrollToTop from './components/common/ScrollToTop';

const HomePage = lazy(() => import('./pages/HomePage'));
const PlatformOverviewPage = lazy(() => import('./pages/PlatformOverviewPage'));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage'));
const DistributorSolutionsPage = lazy(() => import('./pages/DistributorSolutionsPage'));
const RetailerSolutionsPage = lazy(() => import('./pages/RetailerSolutionsPage'));
const NbfcSolutionsPage = lazy(() => import('./pages/NbfcSolutionsPage'));
const ProductFeaturesPage = lazy(() => import('./pages/ProductFeaturesPage'));
const MobileAppPage = lazy(() => import('./pages/MobileAppPage'));
const AboutUsPage = lazy(() => import('./pages/AboutUsPage'));
const BlogListPage = lazy(() => import('./pages/BlogListPage'));
const BlogDetailPage = lazy(() => import('./pages/BlogDetailPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BecomePartnerPage = lazy(() => import('./pages/BecomePartnerPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-surface-canvas">
      <div className="flex items-center gap-3 rounded-2xl border border-surface-border bg-brand-navy-card px-5 py-3 shadow-soft">
        <span className="h-3 w-3 rounded-full bg-brand-lime animate-ping" />
        <span className="text-sm font-semibold text-white">Loading workspace...</span>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MainLayout>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/platform" element={<PlatformOverviewPage />} />
            <Route path="/how-it-works" element={<HowItWorksPage />} />
            <Route path="/solutions/distributors" element={<DistributorSolutionsPage />} />
            <Route path="/solutions/retailers" element={<RetailerSolutionsPage />} />
            <Route path="/solutions/nbfc-lenders" element={<NbfcSolutionsPage />} />
            <Route path="/features" element={<ProductFeaturesPage />} />
            <Route path="/mobile-app" element={<MobileAppPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/become-partner" element={<BecomePartnerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </BrowserRouter>
  );
}
