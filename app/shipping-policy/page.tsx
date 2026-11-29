import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { eventData } from '@/data/eventData';

export const metadata: Metadata = {
  title: `Service Fulfillment | ${eventData.eventName}`,
  description: `On-site mandap, stage, catering, and equipment delivery and setup terms for ${eventData.eventName}.`,
};

export default function ShippingPolicyPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />

      <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-maroon/80 border border-antique-gold/40 text-bright-gold text-[11px] uppercase tracking-wider font-bold mb-3">
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-warm-cream font-bold tracking-tight uppercase">
            Service Fulfillment Policy
          </h1>
          <p className="font-body text-xs sm:text-sm text-warm-cream/65 mt-2">
            How wedding setups, mandaps, equipment, and digital booking receipts are delivered.
          </p>
        </div>

        <div className="p-6 sm:p-10 rounded-3xl bg-card-surface border border-antique-gold/30 shadow-2xl space-y-8 font-body text-sm sm:text-base text-warm-cream/85 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              1. Digital Booking Receipts
            </h2>
            <p>
              Digital booking receipts with a unique QR reference code are generated immediately on-screen upon submitting your wedding planning booking.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              2. On-Site Setup &amp; Equipment Delivery
            </h2>
            <p>
              All mandaps, reception stages, furniture, lighting, and catering setups are delivered and installed on-site at your chosen venue across Ranchi &amp; Jharkhand as scheduled with our planning team.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              3. Studio Address
            </h2>
            <p><strong>Studio Address:</strong> {eventData.business.address.display}</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
