import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { eventData } from '@/data/eventData';

export const metadata: Metadata = {
  title: `Privacy Policy | ${eventData.eventName}`,
  description: `How ${eventData.eventName} collects, protects, and handles your personal information in compliance with Indian privacy laws.`,
};

export default function PrivacyPolicyPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />

      <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-maroon/80 border border-antique-gold/40 text-bright-gold text-[11px] uppercase tracking-wider font-bold mb-3">
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-warm-cream font-bold tracking-tight uppercase">
            Privacy Policy
          </h1>
          <p className="font-body text-xs sm:text-sm text-warm-cream/65 mt-2">
            How {eventData.eventName} collects, protects, and handles your personal information.
          </p>
        </div>

        <div className="p-6 sm:p-10 rounded-3xl bg-card-surface border border-antique-gold/30 shadow-2xl space-y-8 font-body text-sm sm:text-base text-warm-cream/85 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              1. Personal Data We Collect
            </h2>
            <p>We only collect data necessary to prepare accurate quotations, manage wedding setup bookings, and communicate with you:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Contact Information:</strong> Full name, 10-digit mobile phone number, email address, and city or venue location.</li>
              <li><strong>Booking Details:</strong> Selected catering package, booking reference ID, and submission timestamp.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              2. How We Use Your Information
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Fulfillment of Wedding Services:</strong> To coordinate mandap setups, stage designs, equipment delivery, and catering planning.</li>
              <li><strong>Booking Receipts:</strong> Generating digital booking receipts with unique QR reference codes.</li>
              <li><strong>Direct Communication:</strong> Reaching out via WhatsApp, phone, or email to follow up on your booking.</li>
              <li><strong>No Third-Party Data Selling:</strong> We never sell, rent, monetize, or trade your contact or enquiry information with third parties.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              3. Your Rights Under the DPDP Act 2023
            </h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal data. Contact us at{' '}
              <a href={`mailto:${eventData.business.email}`} className="text-bright-gold underline">{eventData.business.email}</a>{' '}
              or call <a href={`tel:${eventData.business.phone.replace(/\s+/g, '')}`} className="text-bright-gold underline">{eventData.business.phone}</a>.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              4. Studio Address
            </h2>
            <p><strong>Studio Address:</strong> {eventData.business.address.display}</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
