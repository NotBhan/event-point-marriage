import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ServicesContent from '@/components/services/ServicesContent';
import { eventData } from '@/data/eventData';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Services & Packages | ${eventData.eventName}`,
  description: `Explore bespoke mandap design, reception stages, royal catering packages, and complete marriage planning by ${eventData.eventName} Ranchi.`,
};

export default function ServicesPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />
      <ServicesContent />
      <Footer />
    </main>
  );
}
