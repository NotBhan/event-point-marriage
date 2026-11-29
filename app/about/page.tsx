import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AboutContent from '@/components/about/AboutContent';
import { eventData } from '@/data/eventData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `About Us | ${eventData.eventName}`,
  description: 'Mandaps, stage designs, furniture and event equipment — planned and delivered by one Ranchi team.',
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />
      <AboutContent />
      <Footer />
    </main>
  );
}
