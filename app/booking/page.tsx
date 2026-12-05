import React, { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import PageHero from '@/components/pages/PageHero';
import Footer from '@/components/Footer';
import BookingDesk from '@/components/booking/BookingDesk';
import InteriorReveal from '@/components/animations/InteriorReveal';
import { eventData } from '@/data/eventData';
import { ShieldCheck, Phone, CheckCircle2, Receipt } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: `Book Consultation | ${eventData.eventName} ${eventData.year}`,
  description: `Submit marriage planning and catering booking enquiries for ${eventData.eventName} (${eventData.dateDisplay}) at ${eventData.venueDisplay}. Direct coordination via ${eventData.organizer.name}.`,
};

interface BookingPageProps {
  searchParams: Promise<{
    pass?: string;
    mandap?: string;
    stage?: string;
    bookingId?: string;
    booking_id?: string;
    status?: string;
    session_id?: string;
  }>;
}

async function BookingDeskWrapper({
  searchParams,
}: {
  searchParams: Promise<{
    pass?: string;
    mandap?: string;
    stage?: string;
    bookingId?: string;
    booking_id?: string;
    status?: string;
    session_id?: string;
  }>;
}) {
  const resolvedParams = await searchParams;
  const effectiveBookingId = resolvedParams.booking_id || resolvedParams.bookingId;
  return (
    <BookingDesk
      initialPassId={resolvedParams.pass}
      initialMandapId={resolvedParams.mandap}
      initialStageId={resolvedParams.stage}
      initialBookingId={effectiveBookingId}
      initialStatus={resolvedParams.status}
      initialSessionId={resolvedParams.session_id}
    />
  );
}

export default function BookingPage({ searchParams }: BookingPageProps) {
  return (
    <main className="relative min-h-screen bg-deep-plum text-warm-cream selection:bg-vermilion selection:text-warm-cream overflow-x-clip">
      <Navbar />

      {/* ====================================================================
          SECTION 1: PAGE HERO (Official Box Office Header with Intro Animation)
          ==================================================================== */}
      <PageHero
        eyebrow="MARRIAGE PLANNING BOOKING DESK"
        title="BOOK YOUR PACKAGE"
        subtitle={`Direct marriage planning and catering booking desk for ${eventData.eventName} (${eventData.dateDisplay}, ${eventData.venueDisplay}). Follow the 3 simple steps below to submit your booking and receive your QR receipt.`}
        badge="DIRECT PLANNER DESK · ZERO CONVENIENCE FEES"
      />

      {/* ====================================================================
          SECTION 2: DEDICATED 3-STAGE INTERACTIVE BOOKING DESK
          ==================================================================== */}
      <section id="booking-stage" className="relative z-20 py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-deep-plum overflow-hidden border-b border-antique-gold/25">
        {/* Full-Section Atmospheric Background Image Layer */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <Image
            src={eventData.gallery.crowdCelebration.src}
            alt="Event Point Ranchi wedding mandap and stage setup"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          {/* Deep Plum Overlay for Legibility */}
          <div className="absolute inset-0 bg-deep-plum/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-plum/95 via-transparent via-30% to-deep-plum/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-deep-plum/50 via-transparent to-deep-plum/50" />
        </div>

        <div className="relative z-10 max-w-5xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-[1360px] mx-auto min-h-[720px]">
          <Suspense
            fallback={
              <div className="min-h-[720px] rounded-3xl bg-royal-maroon/40 border border-antique-gold/30 p-6 sm:p-10 flex flex-col items-center justify-center text-center">
                <div className="w-12 h-12 rounded-full border-2 border-antique-gold/40 border-t-bright-gold animate-spin mb-4" />
                <span className="font-body text-xs sm:text-sm font-semibold tracking-wider text-bright-gold uppercase">
                  Loading Booking Desk...
                </span>
              </div>
            }
          >
            <BookingDeskWrapper searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: BOOKING REASSURANCE & EVENT DESK GUIDANCE
          ==================================================================== */}
      <section className="relative z-20 py-20 px-4 sm:px-6 lg:px-8 bg-royal-maroon/25 border-b border-antique-gold/20">
        <div className="max-w-6xl mx-auto">
          <InteriorReveal variant="up" className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-royal-maroon/80 border border-antique-gold/50 text-bright-gold font-body text-xs uppercase tracking-widest mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-vermilion" />
              <span>BOOKING OVERVIEW</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-warm-cream tracking-wide uppercase">
              MARRIAGE PLANNING BOOKING INFORMATION
            </h2>
          </InteriorReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
            <InteriorReveal variant="up" delay={0.05} className="h-full">
              <div className="rounded-2xl bg-card-surface border border-antique-gold/30 p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-full bg-vermilion/20 border border-vermilion/60 flex items-center justify-center text-vermilion mb-4">
                    <CheckCircle2 className="w-5 h-5 text-bright-gold" />
                  </div>
                  <h3 className="font-display text-2xl text-warm-cream uppercase tracking-wide mb-2">
                    Direct Studio Booking
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-warm-cream/80 leading-relaxed">
                    All marriage planning and catering package bookings are handled directly by {eventData.organizer.name} planners in Ranchi with no third-party markups.
                  </p>
                </div>
                <div className="pt-4 mt-6 border-t border-antique-gold/20 text-xs text-bright-gold font-body font-semibold">
                  Event Point Ranchi
                </div>
              </div>
            </InteriorReveal>

            <InteriorReveal variant="up" delay={0.15} className="h-full">
              <div className="rounded-2xl bg-card-surface border border-antique-gold/30 p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-full bg-amber-glow/20 border border-amber-glow/60 flex items-center justify-center text-amber-glow mb-4">
                    <Receipt className="w-5 h-5 text-bright-gold" />
                  </div>
                  <h3 className="font-display text-2xl text-warm-cream uppercase tracking-wide mb-2">
                    Instant Receipt &amp; QR Code
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-warm-cream/80 leading-relaxed">
                    Upon submitting your booking details, your digital receipt with your unique QR code is generated immediately on-screen for your records and planner follow-up.
                  </p>
                </div>
                <div className="pt-4 mt-6 border-t border-antique-gold/20 text-xs text-bright-gold font-body font-semibold">
                  Digital Receipt &amp; Print PDF
                </div>
              </div>
            </InteriorReveal>

            <InteriorReveal variant="up" delay={0.25} className="h-full">
              <div className="rounded-2xl bg-card-surface border border-antique-gold/30 p-6 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-full bg-bright-gold/20 border border-bright-gold/60 flex items-center justify-center text-bright-gold mb-4">
                    <Phone className="w-5 h-5 text-bright-gold" />
                  </div>
                  <h3 className="font-display text-2xl text-warm-cream uppercase tracking-wide mb-2">
                    Direct Planner Contact
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-warm-cream/80 leading-relaxed">
                    Have questions about mandap dimensions, stage designs, guest counts, or catering menus? Connect with our Ranchi team via WhatsApp or Email.
                  </p>
                </div>
                <div className="pt-4 mt-6 border-t border-antique-gold/20 text-xs text-bright-gold font-body font-semibold">
                  Call or WhatsApp: {eventData.contacts.phones[0]}
                </div>
              </div>
            </InteriorReveal>
          </div>

          {/* Quick Help Strip */}
          <InteriorReveal variant="up" delay={0.3}>
            <div className="rounded-xl bg-deep-plum border border-antique-gold/40 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
              <div className="flex items-center gap-3">
                <span className="text-bright-gold text-base shrink-0" aria-hidden="true">✦</span>
                <span className="font-body text-xs sm:text-sm text-warm-cream">
                  Looking for custom mandap, stage, or equipment requirements? Contact our Ranchi studio.
                </span>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-md bg-royal-maroon hover:bg-royal-maroon/80 border border-antique-gold/60 text-bright-gold font-display text-sm tracking-wider uppercase whitespace-nowrap transition-colors"
              >
                <span>Contact Planners</span>
                <span>→</span>
              </Link>
            </div>
          </InteriorReveal>

          {/* Site-Wide Terms Acceptance */}
          <InteriorReveal variant="up" delay={0.35}>
            <div className="mt-8 max-w-3xl mx-auto space-y-4">
              <p className="text-center text-[11px] font-body text-warm-cream/70 leading-relaxed">
                By using this website or submitting a booking you agree to our{' '}
                <Link href="/terms-and-conditions" className="text-bright-gold underline hover:text-warm-cream">
                  Terms &amp; Conditions
                </Link>
                ,{' '}
                <Link href="/privacy-policy" className="text-bright-gold underline hover:text-warm-cream">
                  Privacy Policy
                </Link>{' '}
                and all other{' '}
                <Link href="/policies" className="text-bright-gold underline hover:text-warm-cream">
                  Policies
                </Link>
                . Already booked?{' '}
                <Link href="/find-pass" className="text-bright-gold underline hover:text-warm-cream">
                  Find your booking
                </Link>
                .
              </p>
            </div>
          </InteriorReveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}
