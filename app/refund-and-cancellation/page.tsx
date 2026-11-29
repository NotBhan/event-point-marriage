import React from 'react';
import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { eventData } from '@/data/eventData';

export const metadata: Metadata = {
  title: `Cancellation & Refund Policy | ${eventData.eventName}`,
  description: `Cancellation timelines, rescheduling options, and refund terms for ${eventData.eventName}.`,
};

export default function RefundAndCancellationPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />

      <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-maroon/80 border border-antique-gold/40 text-bright-gold text-[11px] uppercase tracking-wider font-bold mb-3">
            <span>Legal &amp; Compliance</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl text-warm-cream font-bold tracking-tight uppercase">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="font-body text-xs sm:text-sm text-warm-cream/65 mt-2">
            Transparent cancellation timelines and rescheduling terms for {eventData.eventName}.
          </p>
        </div>

        <div className="p-6 sm:p-10 rounded-3xl bg-card-surface border border-antique-gold/30 shadow-2xl space-y-8 font-body text-sm sm:text-base text-warm-cream/85 leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              1. Cancellation Schedule &amp; Refund Tiers
            </h2>
            <p>
              Because reserving wedding dates and preparing custom mandap and decor materials involves advance procurement, the following schedule applies to confirmed advance bookings:
            </p>
            <div className="overflow-x-auto rounded-xl border border-antique-gold/30">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-deep-plum text-bright-gold uppercase">
                  <tr>
                    <th className="p-3">Notice Period Prior to Event</th>
                    <th className="p-3">Advance Deposit Refund</th>
                    <th className="p-3">Subsequent Partial Payments</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-antique-gold/15">
                  <tr>
                    <td className="p-3 font-semibold">30 or more days</td>
                    <td className="p-3">80% Refund</td>
                    <td className="p-3">100% Refund</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">15 to 29 days</td>
                    <td className="p-3">50% Refund</td>
                    <td className="p-3">100% Refund</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Less than 15 days</td>
                    <td className="p-3">Non-Refundable (0%)</td>
                    <td className="p-3">Subject to raw material deduction</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              2. Date Rescheduling Option
            </h2>
            <p>
              If requested in writing at least <strong>21 days before the original event date</strong>, you may transfer 100% of any paid amount to a new event date within the same calendar year, subject to equipment availability.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl text-bright-gold tracking-wide uppercase">
              3. Support &amp; Cancellations Contact
            </h2>
            <p>
              Email <a href={`mailto:${eventData.business.email}`} className="text-bright-gold underline">{eventData.business.email}</a> or call{' '}
              <a href={`tel:${eventData.business.phone.replace(/\s+/g, '')}`} className="text-bright-gold underline">{eventData.business.phone}</a>.
            </p>
            <p><strong>Studio Address:</strong> {eventData.business.address.display}</p>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  );
}
