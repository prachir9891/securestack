import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { ScrollProgressBar } from '../common/MotionPrimitives';

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen w-full flex flex-col bg-white text-brand-charcoal">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
    </div>
  );
}
