import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PageHero from '@/components/pages/PageHero';
import { eventData } from '@/data/eventData';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: `Event Equipment & Furniture | ${eventData.eventName}`,
  description:
    'Explore wedding chairs, banquet tables, lounge seating, and lighting & backdrops available from Event Point Ranchi.',
};

export default function EquipmentPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-[#FAF6F0] overflow-x-clip">
      <Navbar />

      <PageHero
        eyebrow="FURNITURE & EVENT ESSENTIALS"
        title="EVENT EQUIPMENT"
        subtitle="Browse chairs, banquet tables, lounge seating, and lighting & backdrop equipment available for weddings and receptions across Ranchi & Jharkhand."
        badge="CLEAN INVENTORY · ON-SITE SETUP"
      />

      <section className="relative z-20 py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-deep-plum border-b border-antique-gold/25">
        <div className="max-w-5xl mx-auto space-y-12">
          {eventData.equipment.map((group, idx) => (
            <div key={group.category} className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-antique-gold/30 pb-3">
                <div>
                  <span className="text-[11px] font-body font-bold uppercase tracking-[0.14em] text-bright-gold">
                    Category 0{idx + 1}
                  </span>
                  <h2 className="font-display text-3xl sm:text-4xl text-[#3B121D] font-bold tracking-tight uppercase">
                    {group.category}
                  </h2>
                </div>
                <p className="text-xs sm:text-sm font-body text-muted-cream max-w-md">
                  {group.summary}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((item) => (
                  <article
                    key={item}
                    className="rounded-2xl bg-card-surface border border-antique-gold/40 shadow-sm p-6 flex flex-col justify-between gap-4 hover:border-[#6B1D2F]/60 transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-royal-maroon border border-antique-gold/40 text-[10px] font-body font-bold uppercase tracking-wider text-[#6B1D2F]">
                          {group.category}
                        </span>
                        <Sparkles className="w-4 h-4 text-bright-gold shrink-0" />
                      </div>

                      <h3 className="font-display text-2xl text-[#3B121D] font-bold leading-snug">
                        {item}
                      </h3>

                      <p className="font-body text-xs text-muted-cream leading-relaxed flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#6D7F6B] shrink-0 mt-0.5" />
                        <span>{group.summary}</span>
                      </p>
                    </div>

                    <Link
                      href="/booking"
                      className="w-full py-2.5 px-4 rounded-xl bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] font-display text-xs tracking-wider uppercase font-bold flex items-center justify-center gap-2 transition-colors border border-antique-gold/60"
                    >
                      <span>Enquire &amp; Book</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E5C98B]" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          ))}

          {/* Direct Studio Enquiry Strip */}
          <div className="p-6 sm:p-8 rounded-2xl bg-royal-maroon/60 border border-antique-gold/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h3 className="font-display text-2xl text-[#3B121D] font-bold">
                Need a Custom Equipment List for Your Venue?
              </h3>
              <p className="font-body text-xs sm:text-sm text-muted-cream">
                Share your guest count and venue layout with our Ranchi team for an itemised setup plan.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] font-display text-sm tracking-wider uppercase font-bold border border-antique-gold/60"
            >
              <span>Contact Studio</span>
              <ArrowRight className="w-4 h-4 text-[#E5C98B]" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
