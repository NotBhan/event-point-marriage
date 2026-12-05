import Navbar from '@/components/Navbar';
import Hero from '@/components/hero/Hero';
import EditorialStatement from '@/components/sections/EditorialStatement';
import ExperienceMosaic from '@/components/sections/ExperienceMosaic';
import PassPreview from '@/components/sections/PassPreview';
import VenueFeature from '@/components/sections/VenueFeature';
import FinalBookingCTA from '@/components/sections/FinalBookingCTA';
import Footer from '@/components/Footer';
import { CATERING_ENABLED } from '@/lib/features';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />
      <Hero />
      <EditorialStatement />
      <ExperienceMosaic />
      {CATERING_ENABLED && <PassPreview />}
      <VenueFeature />
      <FinalBookingCTA />
      <Footer />
    </main>
  );
}
