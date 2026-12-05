import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/pages/PageHero';
import DesignDropdownGrid from '@/components/booking/DesignDropdownGrid';
import { eventData } from '@/data/eventData';

export const metadata: Metadata = {
  title: `Reception & Ceremony Stages | ${eventData.eventName}`,
  description:
    'Explore wedding and reception stage designs and expandable options by Event Point Ranchi.',
};

export default function StagesPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-[#FAF6F0] overflow-x-clip">
      <Navbar />

      <PageHero
        eyebrow="RECEPTION & SANGEET BACKDROPS"
        title="WEDDING STAGES"
        subtitle="Select a stage below to expand and explore its available design options, dimensions, and backdrop details."
        badge="TAILORED BACKDROPS · LIGHTING READY"
      />

      <section className="relative z-20 py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-deep-plum border-b border-antique-gold/25">
        <div className="max-w-5xl mx-auto">
          <DesignDropdownGrid items={eventData.stages} kind="stage" mode="browse" />
        </div>
      </section>

      <Footer />
    </main>
  );
}
