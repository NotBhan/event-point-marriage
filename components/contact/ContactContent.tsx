'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { eventData } from '@/data/eventData';
import { isReducedMotion } from '@/components/animations/interiorAnimations';
import { ExternalLink } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ContactContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const deskRef = useRef<HTMLElement>(null);
  const bookingSupportRef = useRef<HTMLElement>(null);
  const sponsorshipRef = useRef<HTMLElement>(null);
  const venueRef = useRef<HTMLElement>(null);
  const finalCtaRef = useRef<HTMLElement>(null);

  const primaryPhoneRaw = eventData.contacts.phones[0].replace(/\D/g, '');
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${primaryPhoneRaw}&text=${encodeURIComponent(
    'Hello Event Point! I would like to enquire about marriage planning and catering packages in Ranchi.'
  )}`;
  const sponsorMailto = `mailto:${eventData.contacts.emails[0]}?subject=${encodeURIComponent(
    'Marriage Planning & Wedding Consultation Enquiry'
  )}&body=${encodeURIComponent(
    'Hello Event Point Team,\n\nWe are looking for marriage planning, mandap decor, and catering packages in Ranchi.\n\nName:\nPhone Number:\nTentative Wedding Date:\nEstimated Guest Count:\n\nRegards,'
  )}`;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isReducedMotion()) return;

    const ctx = gsap.context(() => {
      // 1. Hero Reveal
      if (heroRef.current) {
        const heroElements = heroRef.current.querySelectorAll('.animate-hero-item');
        gsap.fromTo(
          heroElements,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power2.out',
          }
        );
      }

      // 2. Coordination Desk Zones
      if (deskRef.current) {
        const zones = deskRef.current.querySelectorAll('.coordination-card');
        gsap.fromTo(
          zones,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: deskRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // 3. Booking Support
      if (bookingSupportRef.current) {
        const supportCard = bookingSupportRef.current.querySelector('.support-card');
        const steps = bookingSupportRef.current.querySelectorAll('.support-step');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: bookingSupportRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        if (supportCard) {
          tl.fromTo(
            supportCard,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
            0
          );
        }

        if (steps.length > 0) {
          tl.fromTo(
            steps,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'power2.out' },
            0.2
          );
        }
      }

      // 4. Sponsorship Desk
      if (sponsorshipRef.current) {
        const sponsorCard = sponsorshipRef.current.querySelector('.sponsor-panel');
        const sponsorLine = sponsorshipRef.current.querySelector('.sponsor-line');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sponsorshipRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        if (sponsorLine) {
          tl.fromTo(
            sponsorLine,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.8, ease: 'power2.inOut' },
            0
          );
        }

        if (sponsorCard) {
          tl.fromTo(
            sponsorCard,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
            0.15
          );
        }
      }

      // 5. Venue Section
      if (venueRef.current) {
        const venueImage = venueRef.current.querySelector('.venue-image-block');
        const venueInfo = venueRef.current.querySelector('.venue-info-block');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: venueRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        if (venueImage) {
          tl.fromTo(
            venueImage,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            0
          );
        }

        if (venueInfo) {
          tl.fromTo(
            venueInfo,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            0.15
          );
        }
      }

      // 6. Final CTA
      if (finalCtaRef.current) {
        const ctaCard = finalCtaRef.current.querySelector('.final-cta-card');
        if (ctaCard) {
          gsap.fromTo(
            ctaCard,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: finalCtaRef.current,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative z-10 w-full">
      {/* ====================================================================
          SECTION 1: CONTACT HERO ("LET'S TALK." + EVENT POINT BRANDING)
          ==================================================================== */}
      <section
        ref={heroRef}
        className="relative pt-32 pb-20 md:pt-40 md:pb-28 px-4 sm:px-6 lg:px-8 border-b border-antique-gold/25 overflow-hidden"
      >
        {/* Subtle royal glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-royal-maroon/30 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            {/* Left: Headline & Description */}
            <div className="lg:col-span-7">
              <div className="animate-hero-item inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal-maroon/80 border border-antique-gold/40 text-bright-gold text-[11px] uppercase tracking-[0.12em] font-bold mb-6">
                <span>✦</span>
                <span>01 / OFFICIAL COORDINATION DESK</span>
              </div>

              <h1 className="animate-hero-item font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white font-bold tracking-tight uppercase leading-[0.92] mb-6">
                LET&apos;S<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-bright-gold via-warm-cream to-bright-gold">
                  TALK.
                </span>
              </h1>

              <p className="animate-hero-item font-body text-base sm:text-lg text-warm-cream/85 max-w-xl leading-relaxed mb-8">
                Marriage planning consultations, catering package enquiries, and wedding coordination in Ranchi. Direct communication with our planning team.
              </p>

              {/* Compact Studio/Location Strip */}
              <div className="animate-hero-item inline-flex flex-wrap items-center gap-x-4 gap-y-2 py-2.5 px-4 rounded-xl bg-card-surface/70 border border-antique-gold/30 text-xs font-body text-warm-cream/90">
                <span className="text-bright-gold font-bold uppercase tracking-wider">DAILY 9:00 – 21:00</span>
                <span className="text-antique-gold/60">•</span>
                <span>SITE VISITS 10:00 – 19:00</span>
                <span className="text-antique-gold/60">•</span>
                <span className="text-warm-cream">EVENT POINT, MAIN ROAD, RANCHI</span>
              </div>
            </div>

            {/* Right: Authentic Event Point Branding Plaque */}
            <div className="lg:col-span-5 animate-hero-item">
              <div className="relative p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-royal-maroon/60 via-deep-plum/90 to-royal-maroon/40 border-2 border-antique-gold/45 shadow-2xl overflow-hidden">
                <div className="absolute inset-2 rounded-2xl border border-antique-gold/20 pointer-events-none" />
                <span className="absolute top-3 left-3 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
                <span className="absolute top-3 right-3 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
                <span className="absolute bottom-3 left-3 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
                <span className="absolute bottom-3 right-3 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="relative w-44 h-32 sm:w-52 sm:h-38 mb-4">
                    <Image
                      src="/images/client/raascdr/web/eventpoint-logo.webp"
                      alt="Event Point Organizer Logo"
                      fill
                      sizes="(max-width: 640px) 176px, 208px"
                      className="object-contain"
                    />
                  </div>

                  <span className="font-display text-sm sm:text-base text-bright-gold uppercase tracking-[0.1em] font-bold mb-1">
                    EVENT POINT
                  </span>
                  <p className="font-body text-xs text-warm-cream/75 italic mb-4">
                    {eventData.organizer.tagline || 'A Shop for complete Event Solution'}
                  </p>

                  <div className="h-px w-24 bg-gradient-to-r from-transparent via-antique-gold/60 to-transparent mb-3" />

                  <div className="text-[11px] font-body text-warm-cream/80 space-y-0.5">
                    <span className="block text-bright-gold font-semibold uppercase tracking-wider">
                      Business: {eventData.business.name}
                    </span>
                    <span className="block text-warm-cream/90 text-[10px]">
                      Proprietor: {eventData.business.legalName} ({eventData.business.constitution})
                    </span>
                    <span className="block text-bright-gold/80 text-[10px]">
                      GSTIN: {eventData.business.gstin}
                    </span>
                    <span className="block text-warm-cream/60 text-[10px]">
                      {eventData.business.address.plot}, Argora, Ranchi 834002
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 2: OFFICIAL COORDINATION DESK (3 LARGE CONTACT ZONES)
          ==================================================================== */}
      <section
        ref={deskRef}
        className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-b border-antique-gold/25 bg-deep-plum/95"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-body text-xs text-bright-gold uppercase tracking-[0.12em] font-bold block mb-2">
              DIRECT COMMUNICATION
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-wide uppercase">
              OFFICIAL COORDINATION DESK
            </h2>
            <div className="h-0.5 max-w-xs mx-auto bg-gradient-to-r from-transparent via-antique-gold to-transparent mt-4 mb-3" />
            <p className="font-body text-sm text-warm-cream/80">
              Tell us your date, guest count and what matters most — we will reply with availability and an itemised quotation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Zone 1: WhatsApp */}
            <div className="coordination-card relative p-7 sm:p-8 rounded-3xl bg-card-surface border-2 border-antique-gold/40 hover:border-bright-gold transition-all duration-300 shadow-xl flex flex-col justify-between group">
              <div className="absolute inset-2 rounded-2xl border border-antique-gold/15 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-body text-[11px] text-bright-gold uppercase tracking-[0.1em] font-bold">
                    FASTEST RESPONSE
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] shadow-[0_0_8px_#25D366]" aria-hidden="true" />
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-warm-cream uppercase tracking-wide mb-1">
                  WHATSAPP
                </h3>
                <p className="font-body text-xs text-bright-gold uppercase tracking-widest font-semibold mb-4">
                  CHAT WITH EVENT POINT RANCHI
                </p>

                <p className="font-body text-xs sm:text-sm text-warm-cream/80 leading-relaxed mb-6">
                  Direct WhatsApp messaging with our wedding planners for mandaps, stages, equipment, and catering packages.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-antique-gold/20">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-deep-plum font-display text-sm tracking-wider uppercase font-bold shadow-lg transition-transform duration-150 active:scale-[0.98]"
                >
                  <span>CHAT ON WHATSAPP</span>
                  <span className="text-xs">→</span>
                </a>
                <span className="block text-center font-body text-[11px] text-warm-cream/65 mt-2">
                  {eventData.business.phone}
                </span>
              </div>
            </div>

            {/* Zone 2: Phone */}
            <div className="coordination-card relative p-7 sm:p-8 rounded-3xl bg-card-surface border-2 border-antique-gold/40 hover:border-bright-gold transition-all duration-300 shadow-xl flex flex-col justify-between group">
              <div className="absolute inset-2 rounded-2xl border border-antique-gold/15 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-body text-[11px] text-bright-gold uppercase tracking-[0.1em] font-bold">
                    CALL OR WHATSAPP
                  </span>
                  <span className="text-bright-gold text-xs">♦</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-warm-cream uppercase tracking-wide mb-1">
                  CALL US
                </h3>
                <p className="font-body text-xs text-bright-gold uppercase tracking-widest font-semibold mb-4">
                  PLANNING STUDIO DESK
                </p>

                <p className="font-body text-xs sm:text-sm text-warm-cream/80 leading-relaxed mb-6">
                  Speak directly with our Ranchi wedding planning team regarding mandap dimensions, stage designs, and catering availability.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-antique-gold/20 space-y-2">
                {eventData.contacts.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="w-full inline-flex items-center justify-between py-2.5 px-3.5 rounded-lg bg-royal-maroon/70 hover:bg-royal-maroon text-warm-cream border border-antique-gold/30 hover:border-bright-gold text-xs sm:text-sm font-body font-semibold transition-colors"
                  >
                    <span>{phone}</span>
                    <span className="text-bright-gold text-xs uppercase font-bold tracking-wider">CALL</span>
                  </a>
                ))}
                <span className="block text-center font-body text-[11px] text-warm-cream/65 pt-1">
                  Studio hours: Daily 9:00 – 21:00
                </span>
              </div>
            </div>

            {/* Zone 3: Email */}
            <div className="coordination-card relative p-7 sm:p-8 rounded-3xl bg-card-surface border-2 border-antique-gold/40 hover:border-bright-gold transition-all duration-300 shadow-xl flex flex-col justify-between group">
              <div className="absolute inset-2 rounded-2xl border border-antique-gold/15 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-body text-[11px] text-bright-gold uppercase tracking-[0.1em] font-bold">
                    OFFICIAL CORRESPONDENCE
                  </span>
                  <span className="text-bright-gold text-xs">✦</span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl text-warm-cream uppercase tracking-wide mb-1">
                  EMAIL
                </h3>
                <p className="font-body text-xs text-bright-gold uppercase tracking-widest font-semibold mb-4">
                  EMAIL EVENT POINT
                </p>

                <p className="font-body text-xs sm:text-sm text-warm-cream/80 leading-relaxed mb-6">
                  Official correspondence for wedding consultations, mandap decor, catering menus, and booking receipts.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-antique-gold/20 space-y-2">
                {eventData.contacts.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="w-full inline-flex items-center justify-between py-2.5 px-3.5 rounded-lg bg-royal-maroon/70 hover:bg-royal-maroon text-warm-cream border border-antique-gold/30 hover:border-bright-gold text-xs font-body font-semibold transition-colors break-all"
                  >
                    <span className="truncate pr-2">{email}</span>
                    <span className="text-bright-gold text-xs uppercase font-bold tracking-wider shrink-0">EMAIL</span>
                  </a>
                ))}
                {eventData.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between py-2.5 px-3.5 rounded-lg bg-royal-maroon/70 hover:bg-royal-maroon text-bright-gold border border-antique-gold/30 hover:border-bright-gold text-xs font-body font-semibold transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <svg
                        className="w-3.5 h-3.5 text-bright-gold shrink-0 fill-none stroke-current"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <span>Official {social.label}</span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80 shrink-0" />
                  </a>
                ))}
                <span className="block text-center font-body text-[11px] text-warm-cream/65 pt-1">
                  Replies within one working day · Studio Email
                </span>
              </div>
            </div>

            {/* Official Business & Billing Entity Disclosure Card */}
            <div className="w-full md:col-span-3 mt-6 sm:mt-8 p-6 sm:p-8 md:p-10 lg:p-12 rounded-3xl bg-card-surface/95 border-2 border-antique-gold/45 shadow-2xl relative overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-2 sm:inset-3 rounded-2xl border border-antique-gold/15 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8 pb-5 border-b border-antique-gold/25">
                  <div>
                    <span className="font-body text-[11px] sm:text-xs text-bright-gold uppercase tracking-[0.14em] font-bold block mb-1.5">
                      OFFICIAL ENTITY &amp; BILLING INFORMATION
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-warm-cream uppercase tracking-wide">
                      BUSINESS &amp; LEGAL DISCLOSURE
                    </h3>
                  </div>
                  <div className="self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-royal-maroon/90 border border-antique-gold/45 text-bright-gold text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shadow-sm">
                    VERIFIED BUSINESS IDENTITY
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6 text-xs sm:text-sm font-body text-warm-cream/90">
                  <div className="p-5 sm:p-6 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 space-y-2 flex flex-col justify-between hover:border-antique-gold/60 transition-colors shadow-inner">
                    <div>
                      <span className="text-[10px] sm:text-[11px] text-bright-gold uppercase tracking-wider font-bold block mb-1">
                        TRADE NAME
                      </span>
                      <span className="font-semibold text-warm-cream text-base sm:text-lg block leading-snug">
                        {eventData.business.name}
                      </span>
                    </div>
                    <span className="text-xs text-warm-cream/70 block pt-1 border-t border-antique-gold/15">
                      Commercial &amp; Billing Entity ({eventData.business.constitution})
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 space-y-2 flex flex-col justify-between hover:border-antique-gold/60 transition-colors shadow-inner">
                    <div>
                      <span className="text-[10px] sm:text-[11px] text-bright-gold uppercase tracking-wider font-bold block mb-1">
                        LEGAL NAME &amp; PROPRIETOR
                      </span>
                      <span className="font-semibold text-warm-cream text-base sm:text-lg block leading-snug">
                        {eventData.business.legalName}
                      </span>
                    </div>
                    <span className="text-xs text-bright-gold/95 block font-mono font-semibold pt-1 border-t border-antique-gold/15">
                      GSTIN: {eventData.business.gstin}
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 space-y-2 flex flex-col justify-between hover:border-antique-gold/60 transition-colors shadow-inner">
                    <div>
                      <span className="text-[10px] sm:text-[11px] text-bright-gold uppercase tracking-wider font-bold block mb-1">
                        BILLING CONTACT
                      </span>
                      <a
                        href={`tel:${eventData.business.phone.replace(/\s+/g, '')}`}
                        className="font-semibold text-warm-cream text-sm sm:text-base block hover:text-bright-gold transition-colors py-0.5"
                      >
                        {eventData.business.phone}
                      </a>
                      <a
                        href={`mailto:${eventData.business.email}`}
                        className="text-xs text-warm-cream/80 hover:text-bright-gold transition-colors break-all block"
                      >
                        {eventData.business.email}
                      </a>
                    </div>
                    <span className="text-[11px] text-warm-cream/60 block pt-1 border-t border-antique-gold/15">
                      Direct Billing Support Desk
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 space-y-2 flex flex-col justify-between hover:border-antique-gold/60 transition-colors shadow-inner">
                    <div>
                      <span className="text-[10px] sm:text-[11px] text-bright-gold uppercase tracking-wider font-bold block mb-1">
                        PRINCIPAL PLACE OF BUSINESS
                      </span>
                      <p className="text-xs sm:text-[13px] text-warm-cream/90 leading-relaxed">
                        {eventData.business.address.display}
                      </p>
                    </div>
                    <span className="text-[11px] text-warm-cream/60 block pt-1 border-t border-antique-gold/15">
                      Principal Place of Business
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-antique-gold/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs font-body text-warm-cream/75">
                  <div className="flex items-center gap-2">
                    <span className="text-bright-gold">✦</span>
                    <span>
                      Event Presentation Brand: <strong className="text-bright-gold font-semibold">{eventData.organizer.name}</strong> (Presenting {eventData.eventName} {eventData.year})
                    </span>
                  </div>
                  <div className="text-antique-gold/90 italic text-xs">
                    Studio Address: Event Point, Main Road, Ranchi, Jharkhand 834001, India
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 3: BOOKING SUPPORT & DISCLOSURE
          ==================================================================== */}
      <section
        ref={bookingSupportRef}
        className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-b border-antique-gold/25 bg-royal-maroon/20"
      >
        <div className="max-w-5xl mx-auto">
          <div className="support-card relative p-8 sm:p-12 md:p-14 rounded-3xl bg-card-surface border-2 border-antique-gold/45 shadow-2xl overflow-hidden">
            <div className="absolute inset-2 sm:inset-3 rounded-2xl border border-antique-gold/20 pointer-events-none" />
            <span className="absolute top-4 left-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
            <span className="absolute top-4 right-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
            <span className="absolute bottom-4 left-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
            <span className="absolute bottom-4 right-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>

            <div className="relative z-10 text-center max-w-2xl mx-auto mb-12">
              <span className="font-body text-xs text-bright-gold uppercase tracking-[0.12em] font-bold block mb-2">
                TRANSPARENT BOOKING PROCESS
              </span>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-wide uppercase">
                NEED HELP WITH YOUR BOOKING?
              </h2>
              <div className="h-0.5 max-w-xs mx-auto bg-gradient-to-r from-transparent via-antique-gold to-transparent mt-4 mb-4" />
              <p className="font-body text-sm sm:text-base text-warm-cream/85">
                Our wedding planning desk operates with complete clarity. Here is how your booking request progresses from selection to planner coordination.
              </p>
            </div>

            {/* 4 Steps */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <div className="support-step p-5 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 flex flex-col">
                <span className="font-display text-2xl text-bright-gold font-bold mb-2">01</span>
                <h3 className="font-display text-base text-warm-cream uppercase tracking-wide mb-2">
                  SELECT A PACKAGE
                </h3>
                <p className="font-body text-xs text-warm-cream/75 leading-relaxed">
                  Choose from Regal Celebration Spread (Silver), Grand Imperial Buffet (Gold), or Royal Shahi Feast (Platinum) per-plate catering packages.
                </p>
              </div>

              <div className="support-step p-5 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 flex flex-col">
                <span className="font-display text-2xl text-bright-gold font-bold mb-2">02</span>
                <h3 className="font-display text-base text-warm-cream uppercase tracking-wide mb-2">
                  ENTER DETAILS
                </h3>
                <p className="font-body text-xs text-warm-cream/75 leading-relaxed">
                  Provide your name, WhatsApp phone number, email, and city so our Ranchi coordinators can reach you.
                </p>
              </div>

              <div className="support-step p-5 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 flex flex-col">
                <span className="font-display text-2xl text-bright-gold font-bold mb-2">03</span>
                <h3 className="font-display text-base text-warm-cream uppercase tracking-wide mb-2">
                  RECEIVE QR RECEIPT
                </h3>
                <p className="font-body text-xs text-warm-cream/75 leading-relaxed">
                  Generate your official Booking ID and instantly receive your printable receipt with a unique QR code.
                </p>
              </div>

              <div className="support-step p-5 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 flex flex-col">
                <span className="font-display text-2xl text-bright-gold font-bold mb-2">04</span>
                <h3 className="font-display text-base text-warm-cream uppercase tracking-wide mb-2">
                  CONNECT WITH PLANNER
                </h3>
                <p className="font-body text-xs text-warm-cream/75 leading-relaxed">
                  Contact our Ranchi wedding planners via WhatsApp or Email directly from your receipt to finalize mandap, stage, equipment, and catering details.
                </p>
              </div>
            </div>

            {/* 24-Hour Hold & Compliance Disclosure Callout */}
            <div className="relative z-10 p-5 rounded-xl bg-royal-maroon/80 border border-antique-gold/40 text-center max-w-3xl mx-auto mb-8 space-y-2">
              <p className="font-body text-xs sm:text-sm text-warm-cream font-medium leading-relaxed">
                <span className="text-bright-gold font-bold uppercase tracking-wider block sm:inline mr-2">Reservation Policy:</span>
                Submitting an online booking holds your passes for up to 24 hours. Completing payment immediately confirms your allocation and generates your verified digital booking receipt. Retain your Request ID for booking reference and coordination with our desk.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-body text-bright-gold/90 pt-1">
                <Link href="/pricing" className="underline hover:text-warm-cream">Pass Pricing</Link>
                <span>•</span>
                <Link href="/terms-and-conditions" className="underline hover:text-warm-cream">Terms &amp; Conditions</Link>
                <span>•</span>
                <Link href="/privacy-policy" className="underline hover:text-warm-cream">Privacy Policy</Link>
                <span>•</span>
                <Link href="/refund-and-cancellation" className="underline hover:text-warm-cream">Cancellation &amp; Refund</Link>
                <span>•</span>
                <Link href="/shipping-policy" className="underline hover:text-warm-cream">Fulfillment Policy</Link>
              </div>
            </div>

            {/* CTA to Booking Desk */}
            <div className="relative z-10 text-center">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-vermilion via-amber-glow to-vermilion text-warm-cream font-display text-base tracking-wider uppercase font-bold border border-antique-gold/70 shadow-lg hover:scale-[1.02] transition-transform duration-150"
              >
                <span>OPEN BOOKING DESK</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 4: SPONSORSHIP DESK ("PARTNER WITH RAAS UTSAV.")
          ==================================================================== */}
      <section
        ref={sponsorshipRef}
        className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-b border-antique-gold/25 bg-deep-plum"
      >
        <div className="max-w-6xl mx-auto">
          <div className="sponsor-panel relative p-8 sm:p-12 md:p-14 rounded-3xl bg-card-surface border-2 border-bright-gold/50 shadow-2xl overflow-hidden">
            {/* Gold Drawing Keyline */}
            <div className="sponsor-line absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-antique-gold via-bright-gold to-antique-gold" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-royal-maroon border border-bright-gold/40 text-bright-gold text-[11px] uppercase tracking-[0.1em] font-bold mb-4">
                  <span>✦</span>
                  <span>CUSTOM WEDDING CONSULTATIONS</span>
                </div>

                <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight uppercase mb-4">
                  PLAN YOUR DREAM<br />
                  <span className="text-bright-gold">MARRIAGE WITH US.</span>
                </h2>

                <p className="font-body text-sm sm:text-base text-warm-cream/85 leading-relaxed mb-6 max-w-2xl">
                  From bespoke floral mandaps and reception stages to Silver, Gold, and Platinum catering feasts, our Ranchi studio coordinates every ceremony from Haldi and Mehendi to the grand wedding reception.
                </p>

                <div className="flex flex-wrap items-center gap-3 text-xs font-body text-bright-gold font-semibold uppercase tracking-wider">
                  <span className="px-3 py-1.5 rounded-lg bg-deep-plum/80 border border-antique-gold/30">
                    Mandap &amp; Stage Design
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-deep-plum/80 border border-antique-gold/30">
                    Royal Catering Packages
                  </span>
                  <span className="px-3 py-1.5 rounded-lg bg-deep-plum/80 border border-antique-gold/30">
                    End-to-End Coordination
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <a
                  href={sponsorMailto}
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-gradient-to-r from-vermilion to-amber-glow text-warm-cream font-display text-sm tracking-wider uppercase font-bold border border-antique-gold/70 shadow-lg hover:scale-[1.02] transition-transform duration-150 text-center"
                >
                  <span>EMAIL WEDDING ENQUIRY</span>
                  <span>→</span>
                </a>

                <a
                  href={`tel:${primaryPhoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-royal-maroon hover:bg-royal-maroon/80 text-warm-cream font-display text-xs tracking-wider uppercase border border-antique-gold/40 hover:border-bright-gold transition-colors text-center font-semibold"
                >
                  <span>CALL PLANNER DESK ({eventData.business.phone})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 5: VENUE SECTION ("MEET US AT UPWAN LAWN.")
          ==================================================================== */}
      <section
        ref={venueRef}
        className="relative py-20 md:py-28 px-4 sm:px-6 lg:px-8 border-b border-antique-gold/25 bg-royal-maroon/15"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="font-body text-xs text-bright-gold uppercase tracking-[0.12em] font-bold block mb-2">
              VISIT THE STUDIO
            </span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-wide uppercase">
              WHERE TO<br />
              <span className="text-bright-gold">FIND US.</span>
            </h2>
            <div className="h-0.5 max-w-xs mx-auto bg-gradient-to-r from-transparent via-antique-gold to-transparent mt-4 mb-3" />
            <p className="font-body text-sm text-warm-cream/80">
              Event Point, Main Road, Ranchi, Jharkhand 834001, India
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Studio Banner Image */}
            <div className="venue-image-block lg:col-span-7 relative min-h-[300px] sm:min-h-[400px] rounded-3xl overflow-hidden border-2 border-antique-gold/40 shadow-2xl">
              <Image
                src="/images/mandap/banner-hero.webp"
                alt="Event Point Ranchi — Wedding Mandaps, Stage Designs & Event Equipment"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-plum/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 px-4 py-2 rounded-xl bg-deep-plum/80 border border-antique-gold/40 text-xs font-body text-warm-cream">
                <span className="text-bright-gold font-bold uppercase tracking-wider block">EVENT POINT RANCHI</span>
                <span>Main Road, Ranchi, Jharkhand 834001, India</span>
              </div>
            </div>

            {/* Studio Metadata Box */}
            <div className="venue-info-block lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-card-surface border-2 border-antique-gold/40 shadow-xl flex flex-col justify-between">
              <div>
                <span className="font-body text-xs text-bright-gold uppercase tracking-[0.1em] font-bold block mb-2">
                  STUDIO DETAILS
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-warm-cream uppercase tracking-wide mb-6">
                  EVENT POINT RANCHI
                </h3>

                <div className="space-y-4 font-body text-sm text-warm-cream/85">
                  <div className="p-3.5 rounded-xl bg-deep-plum/70 border border-antique-gold/25">
                    <span className="text-[11px] text-bright-gold uppercase tracking-wider font-bold block mb-0.5">
                      STUDIO HOURS
                    </span>
                    <span className="font-semibold text-warm-cream">Daily 9:00 – 21:00</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-deep-plum/70 border border-antique-gold/25">
                    <span className="text-[11px] text-bright-gold uppercase tracking-wider font-bold block mb-0.5">
                      SITE VISITS
                    </span>
                    <span className="font-semibold text-warm-cream">Daily 10:00 – 19:00</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-deep-plum/70 border border-antique-gold/25">
                    <span className="text-[11px] text-bright-gold uppercase tracking-wider font-bold block mb-0.5">
                      LOCATION
                    </span>
                    <span className="font-semibold text-warm-cream block">Event Point, Main Road</span>
                    <span className="text-xs text-warm-cream/70">Ranchi, Jharkhand 834001, India</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-antique-gold/20">
                <a
                  href="https://maps.google.com/?q=Chanakya+BNR+Hotel+Ranchi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-royal-maroon hover:bg-royal-maroon/80 text-warm-cream font-display text-xs tracking-wider uppercase border border-antique-gold/40 hover:border-bright-gold transition-colors font-bold text-center"
                >
                  <span>VIEW LOCATION ON GOOGLE MAPS</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SECTION 6: FINAL CTA ("READY TO MAKE IT A NIGHT?")
          ==================================================================== */}
      <section
        ref={finalCtaRef}
        className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-deep-plum text-center overflow-hidden"
      >
        <div className="max-w-4xl mx-auto">
          <div className="final-cta-card relative p-10 sm:p-14 md:p-16 rounded-3xl bg-card-surface border-2 border-antique-gold/45 shadow-2xl overflow-hidden">
            <div className="absolute inset-2 sm:inset-3 rounded-2xl border border-antique-gold/20 pointer-events-none" />
            <span className="absolute top-4 left-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
            <span className="absolute top-4 right-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
            <span className="absolute bottom-4 left-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>
            <span className="absolute bottom-4 right-4 text-bright-gold text-[10px] select-none pointer-events-none">♦</span>

            <div className="relative z-10 max-w-2xl mx-auto">
              <span className="font-body text-xs text-bright-gold uppercase tracking-[0.12em] font-bold block mb-3">
                START PLANNING
              </span>

              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-white font-bold tracking-tight uppercase mb-4">
                READY TO PLAN YOUR WEDDING?
              </h2>

              <p className="font-body text-sm sm:text-base text-warm-cream/85 leading-relaxed mb-8">
                Select your catering package or contact Event Point Ranchi directly to schedule your marriage planning consultation.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
                <Link
                  href="/booking"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-vermilion via-amber-glow to-vermilion text-warm-cream font-display text-base tracking-wider uppercase font-bold border border-antique-gold/70 shadow-lg hover:scale-[1.02] transition-transform duration-150"
                >
                  <span>BOOK CONSULTATION</span>
                  <span>→</span>
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-royal-maroon hover:bg-royal-maroon/80 text-warm-cream font-display text-base tracking-wider uppercase font-bold border border-antique-gold/40 hover:border-bright-gold transition-colors"
                >
                  <span>WHATSAPP EVENT POINT</span>
                </a>
              </div>

              {/* Business & Event Contacts Summary */}
              <div className="pt-6 border-t border-antique-gold/20 flex flex-col sm:flex-row items-center justify-center gap-x-6 gap-y-2 text-xs font-body text-warm-cream/75 text-center">
                <span>Business: <strong>{eventData.business.name}</strong> · Legal Name / Proprietor: <strong>{eventData.business.legalName}</strong> ({eventData.business.constitution}) · GSTIN: <strong>{eventData.business.gstin}</strong></span>
                <span className="hidden sm:inline">•</span>
                <span>Helpline: {eventData.business.phone}</span>
                <span className="hidden sm:inline">•</span>
                <span>Email: {eventData.business.email}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
