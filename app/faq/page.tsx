import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { eventData, passesByPrice } from '@/data/eventData';
import { HelpCircle, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: `FAQ — Marriage Planning & Catering | ${eventData.eventName}`,
  description: `Frequently asked questions about marriage planning bookings, catering packages, QR receipts, and contacting ${eventData.eventName} Ranchi.`,
};

const FAQ_SECTIONS = [
  {
    title: 'BOOKING & RECEIPT',
    items: [
      {
        q: 'How do I submit a marriage planning booking?',
        a: (
          <>
            Visit the <Link href="/booking" className="text-bright-gold underline">Booking Desk</Link>, select one of
            our catering packages, enter your contact details, and submit. Your booking is saved immediately and
            generates a printable receipt with a unique QR code.
          </>
        ),
      },
      {
        q: 'Is online payment required when submitting a booking?',
        a: (
          <>
            No. Online payment is currently not required on the website. After submitting your booking, you can contact
            our planning team directly via WhatsApp or Email to discuss your wedding dates, venue, and final arrangements.
          </>
        ),
      },
      {
        q: 'How can I retrieve my booking receipt later?',
        a: (
          <>
            Use <Link href="/find-pass" className="text-bright-gold underline">Find Booking</Link> with the email address
            you used during booking to view or print your receipt and QR code at any time.
          </>
        ),
      },
    ],
  },
  {
    title: 'CATERING PACKAGES & PLANNING',
    items: [
      {
        q: 'What catering packages are available?',
        a: (
          <>
            We offer three curated catering packages: {passesByPrice.map((tier) => `${tier.name} (${tier.priceDisplay} per plate)`).join(', ')}.
          </>
        ),
      },
      {
        q: 'Can I customize mandap decor and ceremony setups?',
        a: (
          <>
            Yes. Our Ranchi planning studio designs custom mandaps, reception stages, lighting, seating, and ceremony
            arrangements for Haldi, Mehendi, Sangeet, Wedding, and Reception functions.
          </>
        ),
      },
    ],
  },
  {
    title: 'CONTACT & STUDIO',
    items: [
      {
        q: 'Where is the Event Point Ranchi studio located?',
        a: (
          <>
            {eventData.business.address.display}. Studio visits are welcome daily from 10:00 AM to 7:00 PM.
          </>
        ),
      },
      {
        q: 'How can I contact the marriage planners?',
        a: (
          <>
            Call <a href={`tel:${eventData.business.phone.replace(/\s+/g, '')}`} className="text-bright-gold underline">{eventData.business.phone}</a>,
            email <a href={`mailto:${eventData.business.email}`} className="text-bright-gold underline">{eventData.business.email}</a>, or
            message us directly on WhatsApp from your booking receipt or the{' '}
            <Link href="/contact" className="text-bright-gold underline">Contact</Link> page.
          </>
        ),
      },
    ],
  },
];

export default function FaqPage() {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />

      <div className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal-maroon/80 border border-antique-gold/40 text-bright-gold text-[11px] uppercase tracking-[0.14em] font-bold mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl text-warm-cream font-bold tracking-tight uppercase">
            MARRIAGE PLANNING FAQ
          </h1>
          <div className="h-0.5 max-w-xs mx-auto bg-gradient-to-r from-transparent via-bright-gold to-transparent my-4" />
          <p className="font-body text-sm sm:text-base text-warm-cream/80 max-w-xl mx-auto">
            Answers about bookings, QR receipts, catering packages, and contacting {eventData.eventName} Ranchi.
          </p>
        </div>

        <div className="space-y-8">
          {FAQ_SECTIONS.map((section) => (
            <section
              key={section.title}
              className="p-6 sm:p-8 rounded-3xl bg-card-surface border border-antique-gold/35 shadow-xl space-y-5"
            >
              <h2 className="font-display text-xl sm:text-2xl text-bright-gold uppercase tracking-wider border-b border-antique-gold/20 pb-3">
                {section.title}
              </h2>
              <div className="space-y-4">
                {section.items.map((item) => (
                  <div key={item.q} className="space-y-1.5">
                    <h3 className="font-body font-bold text-warm-cream text-sm sm:text-base">
                      {item.q}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-warm-cream/80 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-vermilion to-amber-glow text-warm-cream font-display text-base tracking-wider uppercase font-bold border border-antique-gold/70 shadow-lg"
          >
            <span>BOOK CONSULTATION</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <Footer />
    </main>
  );
}
