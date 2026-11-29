import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { eventData } from '@/data/eventData';

export const metadata: Metadata = {
  title: `Policies & Legal | ${eventData.eventName}`,
  description: `All policies, terms, privacy, and cancellation guidelines for ${eventData.eventName}.`,
};

export default function PoliciesPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />

      <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-maroon/80 border border-antique-gold/40 text-bright-gold text-[11px] uppercase tracking-wider font-bold mb-3">
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-warm-cream font-bold tracking-tight uppercase">
            Policies &amp; Legal Hub
          </h1>
          <p className="font-body text-xs sm:text-sm text-warm-cream/65 mt-2">
            Official policies for {eventData.eventName} wedding planning, mandaps, stage designs, catering, and equipment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          {[
            { href: '/terms-and-conditions', title: 'Terms & Conditions', desc: 'Scope of services, pricing in INR, and site access.' },
            { href: '/privacy-policy', title: 'Privacy Policy', desc: 'Data collection, usage, and DPDP Act 2023 rights.' },
            { href: '/refund-and-cancellation', title: 'Cancellation & Refund Policy', desc: 'Notice periods, refund tiers, and 21-day rescheduling.' },
            { href: '/shipping-policy', title: 'Service Fulfillment Policy', desc: 'Digital booking receipts and on-site venue installation.' },
            { href: '/pricing', title: 'Catering Packages', desc: 'Silver, Gold, and Platinum catering menus and per-plate rates.' },
            { href: '/faq', title: 'Marriage Planning FAQ', desc: 'Booking flow, QR receipts, catering, and studio hours.' },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="p-6 rounded-2xl bg-card-surface border border-antique-gold/35 hover:border-bright-gold transition-colors space-y-2"
            >
              <h2 className="font-display text-xl text-bright-gold uppercase">{item.title}</h2>
              <p className="font-body text-xs sm:text-sm text-warm-cream/80">{item.desc}</p>
            </Link>
          ))}
        </div>

        <div className="p-6 rounded-2xl bg-card-surface border border-antique-gold/30 font-body text-xs sm:text-sm text-warm-cream/85 space-y-1">
          <p><strong>Studio Address:</strong> {eventData.business.address.display}</p>
          <p><strong>Phone / WhatsApp:</strong> {eventData.business.phone} · <strong>Email:</strong> {eventData.business.email}</p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
