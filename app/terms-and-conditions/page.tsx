import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { eventData } from '@/data/eventData';

export const metadata: Metadata = {
  title: `Terms & Conditions | ${eventData.eventName}`,
  description: `Terms governing enquiries, bookings, mandap, stage, catering, and equipment services with ${eventData.eventName}.`,
};

export default function TermsAndConditionsPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />

      <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-maroon/80 border border-antique-gold/40 text-bright-gold text-[11px] uppercase tracking-wider font-bold mb-3">
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-warm-cream font-bold tracking-tight uppercase">
            Terms &amp; Conditions
          </h1>
          <p className="font-body text-xs sm:text-sm text-warm-cream/65 mt-2">
            These terms govern all enquiries, quotations, bookings, and service delivery with {eventData.eventName}.
          </p>
        </div>

        <div className="p-6 sm:p-10 rounded-3xl bg-card-surface border border-antique-gold/30 shadow-2xl space-y-8 font-body text-sm sm:text-base text-warm-cream/85 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              Entity Details
            </h2>
            <div className="p-4 rounded-xl bg-deep-plum/70 border border-antique-gold/25 text-xs sm:text-sm space-y-1">
              <p><strong>Trade Name:</strong> {eventData.business.name}</p>
              <p><strong>Registered Address:</strong> {eventData.business.address.display}</p>
              <p><strong>Official Email:</strong> {eventData.business.email}</p>
              <p><strong>Customer Service:</strong> {eventData.business.phone}</p>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing this website or submitting a wedding planning booking, you agree to be bound by these Terms &amp; Conditions, our{' '}
              <Link href="/privacy-policy" className="text-bright-gold underline">Privacy Policy</Link>, and our{' '}
              <Link href="/refund-and-cancellation" className="text-bright-gold underline">Cancellation &amp; Refund Policy</Link>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              2. Scope of Services
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Mandap &amp; Stage Architecture:</strong> Custom wedding mandap setups, floral decoration, stage lighting, and backdrop structures.</li>
              <li><strong>Venue Layout Coordination:</strong> Spatial layout design and ambient lighting setups.</li>
              <li><strong>Furniture &amp; Event Equipment Rentals:</strong> Seating arrangements, VIP banquet sofas, dining chairs, buffet stations, sound setups, and generators.</li>
              <li><strong>Catering Hospitality:</strong> Buffet planning, curated vegetarian and non-vegetarian banquet menus, and live counter management.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              3. Pricing, Currency &amp; Enquiries
            </h2>
            <p>
              All prices and estimates are quoted in <strong>Indian National Rupees (INR / ₹)</strong>. An online booking submission is an enquiry and does not constitute a guaranteed date reservation until confirmed directly with {eventData.eventName}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              4. Customer Responsibilities &amp; Site Access
            </h2>
            <p>
              Clients are requested to coordinate venue access, setup timelines, and site requirements with {eventData.eventName} staff to ensure smooth mandap, stage, catering, and equipment delivery.
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
