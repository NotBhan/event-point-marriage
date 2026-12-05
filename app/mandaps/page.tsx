import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/pages/PageHero';
import DesignDropdownGrid from '@/components/booking/DesignDropdownGrid';
import { eventData } from '@/data/eventData';

export const metadata: Metadata = {
  title: `Wedding Mandaps | ${eventData.eventName}`,
  description:
    'Explore handcrafted wedding mandap designs and expandable options by Event Point Ranchi.',
};

export default function MandapsPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-[#FAF6F0] overflow-x-clip">
      <Navbar />

      <PageHero
        eyebrow="CEREMONY ARCHITECTURE"
        title="WEDDING MANDAPS"
        subtitle="Select a mandap below to expand and explore its available design options, dimensions, and styling details."
        badge="CUSTOM DIMENSIONS · ON-SITE SETUP"
      />

      <section className="relative z-20 py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-deep-plum border-b border-antique-gold/25">
        <div className="max-w-5xl mx-auto">
          <DesignDropdownGrid items={eventData.mandaps} kind="mandap" mode="browse" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
