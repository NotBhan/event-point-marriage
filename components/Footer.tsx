import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { eventData } from '@/data/eventData';
import FolkBorder from './decorations/FolkBorder';
import {
  Gem,
  MapPin,
  Calendar,
  Clock,
  ArrowUpRight,
  Phone,
  Mail,
  ShieldCheck,
  Search,
  Sparkles,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer-burgundy relative z-30 w-full bg-deep-plum text-warm-cream border-t-2 border-antique-gold/30 overflow-hidden">
      {/* Ambient Radial Golden & Maroon Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(197,160,89,0.15),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 sm:w-96 h-72 sm:h-96 bg-royal-maroon/40 rounded-full blur-3xl pointer-events-none -mr-24 sm:-mr-32 -mt-24 sm:-mt-32" />
      <div className="absolute bottom-0 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-royal-maroon/30 rounded-full blur-3xl pointer-events-none -ml-24 sm:-ml-32 -mb-24 sm:-mb-32" />

      {/* Grand Pre-Footer Interactive CTA Banner */}
      <div className="relative border-b border-antique-gold/20 bg-gradient-to-r from-royal-maroon/80 via-deep-plum to-royal-maroon/80 px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="max-w-7xl mx-auto flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left min-w-0">
            <div className="w-12 h-12 rounded-full bg-royal-maroon border border-bright-gold/50 flex items-center justify-center shrink-0 shadow-lg shadow-bright-gold/10">
              <Sparkles className="w-6 h-6 text-bright-gold animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
                <span className="text-[10px] sm:text-[11px] font-body uppercase tracking-[0.16em] sm:tracking-[0.2em] font-bold text-bright-gold">
                  {eventData.edition}
                </span>
                <span className="text-vermilion text-xs" aria-hidden="true">♦</span>
                <span className="text-[10px] sm:text-[11px] font-body text-warm-cream/80 font-medium">
                  {eventData.dateDisplay}
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl text-warm-cream tracking-wide leading-snug text-balance">
                Plan Your Dream Wedding With Event Point Ranchi
              </h2>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 shrink-0 w-full xl:w-auto">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-[#FAF6F0] hover:bg-[#F2EAE0] text-[#521322] font-display text-sm font-bold tracking-wider uppercase border border-antique-gold shadow-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              <Gem className="w-4 h-4 text-[#6B1D2F] shrink-0" />
              <span>{eventData.ctas.primary}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>

            <Link
              href="/find-pass"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-royal-maroon/60 hover:bg-royal-maroon text-warm-cream/90 hover:text-bright-gold border border-antique-gold/40 text-xs font-body font-medium tracking-wide transition-all"
            >
              <Search className="w-3.5 h-3.5 text-bright-gold shrink-0" />
              <span>Find My Booking</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 pb-8 sm:pb-10 relative z-10">
        {/* Top Decorative Folk Border */}
        <div className="w-full max-w-xs sm:max-w-md mx-auto mb-10 sm:mb-12 opacity-80">
          <FolkBorder />
        </div>

        {/* Main responsive grid: 1 col mobile · 2 cols tablet · 12 cols desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-12 gap-x-8 gap-y-10 sm:gap-y-12 mb-12 xl:mb-14">
          {/* Column 1: Brand & Verified Organizer (full width on mobile/tablet, 4/12 desktop) */}
          <div className="sm:col-span-2 xl:col-span-4 flex flex-col items-start text-left">
            <Link
              href="/"
              className="flex items-center gap-3.5 group mb-4 select-none max-w-full"
              aria-label="Event Point Ranchi — Home"
            >
              <div className="relative w-12 h-12 shrink-0 rounded-lg p-1 bg-royal-maroon/60 border border-antique-gold/40">
                <Image
                  src="/images/client/raascdr/web/eventpoint-logo-nav.webp"
                  alt="Event Point Logo"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="font-display text-xl sm:text-2xl text-warm-cream tracking-wide group-hover:text-bright-gold transition-colors font-semibold">
                    {eventData.eventName}
                  </span>
                  <span className="text-vermilion text-xs" aria-hidden="true">♦</span>
                  <span className="font-display text-sm text-bright-gold font-bold">
                    {eventData.year}
                  </span>
                </div>
                <span className="font-body text-[10px] text-antique-gold tracking-[0.12em] sm:tracking-[0.14em] font-bold uppercase">
                  Presented by {eventData.organizer.name}
                </span>
              </div>
            </Link>

            <p className="font-body text-xs sm:text-sm text-warm-cream/75 leading-relaxed mb-5 max-w-prose">
              {eventData.tagline}. Bespoke wedding mandaps, stage designs, royal catering packages, and end-to-end marriage planning across Ranchi &amp; Jharkhand.
            </p>

            {/* Verified Organizer Provenance Card */}
            <div className="w-full p-4 rounded-xl bg-royal-maroon/40 border border-antique-gold/30 backdrop-blur-sm shadow-md space-y-2.5">
              <div className="flex items-center gap-3 pb-2 border-b border-antique-gold/20">
                <div className="relative w-10 h-7 shrink-0">
                  <Image
                    src="/images/client/raascdr/web/eventpoint-logo.webp"
                    alt="Event Point Official Organizer Logo"
                    fill
                    sizes="40px"
                    className="object-contain"
                  />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-[11px] font-body text-bright-gold font-bold tracking-wider uppercase flex items-center gap-1.5">
                    <span>{eventData.organizer.name}</span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  </span>
                  <span className="text-[9px] font-body text-warm-cream/70">
                    Official Presentation &amp; Event Solutions
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-x-4 gap-y-1 text-[10px] font-body text-warm-cream/75 leading-snug">
                <div>
                  <span className="text-bright-gold font-semibold uppercase">Business:</span>{' '}
                  {eventData.business.name}
                </div>
                <div>
                  <span className="text-bright-gold font-semibold uppercase">Proprietor:</span>{' '}
                  {eventData.business.legalName}
                </div>
                <div className="min-[400px]:col-span-2">
                  <span className="text-bright-gold font-semibold uppercase">GSTIN:</span>{' '}
                  <span className="font-mono text-warm-cream font-medium">{eventData.business.gstin}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <nav className="xl:col-span-2 flex flex-col min-w-0" aria-label="Explore">
            <h3 className="font-display text-sm sm:text-base text-bright-gold tracking-widest uppercase mb-4 pb-1.5 border-b border-antique-gold/20 flex items-center justify-between">
              <span>EXPLORE</span>
              <span className="text-vermilion text-xs" aria-hidden="true">♦</span>
            </h3>
            <ul className="space-y-2.5 font-body text-xs sm:text-sm text-warm-cream/80">
              {[
                { href: '/', label: 'Home Overview' },
                { href: '/about', label: 'About Us' },
                { href: '/services', label: 'Planning Services' },
                { href: '/pricing', label: 'Catering Packages' },
                { href: '/contact', label: 'Studio & Contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-bright-gold hover:translate-x-1 transition-all inline-flex items-center gap-2 py-0.5"
                  >
                    <span className="text-vermilion text-[8px]" aria-hidden="true">♦</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/booking"
                  className="text-bright-gold font-semibold hover:text-amber-glow hover:translate-x-1 transition-all inline-flex items-center gap-2 py-0.5 pt-1.5"
                >
                  <span className="text-vermilion text-[8px]" aria-hidden="true">♦</span>
                  <span>Book Consultation</span>
                </Link>
              </li>
              <li>
                <Link
                  href="/find-pass"
                  className="text-bright-gold font-semibold hover:text-amber-glow hover:translate-x-1 transition-all inline-flex items-center gap-2 py-0.5"
                >
                  <span className="text-vermilion text-[8px]" aria-hidden="true">♦</span>
                  <span>Find Your Booking</span>
                </Link>
              </li>
            </ul>
          </nav>

          {/* Column 3: Mandatory Policies & Compliance */}
          <nav className="xl:col-span-3 flex flex-col min-w-0" aria-label="Legal and policies">
            <h3 className="font-display text-sm sm:text-base text-bright-gold tracking-widest uppercase mb-4 pb-1.5 border-b border-antique-gold/20 flex items-center justify-between">
              <span>LEGAL &amp; POLICIES</span>
              <span className="text-vermilion text-xs" aria-hidden="true">♦</span>
            </h3>
            <ul className="space-y-2.5 font-body text-xs sm:text-sm text-warm-cream/80">
              {[
                { href: '/pricing', label: 'Catering Package Rates' },
                { href: '/terms-and-conditions', label: 'Terms & Conditions' },
                { href: '/privacy-policy', label: 'Privacy Policy' },
                { href: '/refund-and-cancellation', label: 'Cancellation & Refund Policy' },
                { href: '/shipping-policy', label: 'Service Fulfillment' },
                { href: '/faq', label: 'Marriage Planning FAQ' },
                { href: '/policies', label: 'All Policies & Legal' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-bright-gold hover:translate-x-1 transition-all inline-flex items-center gap-2 py-0.5"
                  >
                    <span className="text-bright-gold/70 text-[8px]" aria-hidden="true">♦</span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-4 p-2.5 rounded-lg bg-royal-maroon/30 border border-antique-gold/20 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[10px] font-body text-warm-cream/70 leading-tight">
                Instant booking receipt &amp; confirmation on submission.
              </span>
            </div>
          </nav>

          {/* Column 4: Studio Logistics & Direct Contact (full width tablet, 3/12 desktop) */}
          <div className="sm:col-span-2 xl:col-span-3 flex flex-col min-w-0">
            <h3 className="font-display text-sm sm:text-base text-bright-gold tracking-widest uppercase mb-4 pb-1.5 border-b border-antique-gold/20 flex items-center justify-between">
              <span>STUDIO &amp; HELPDESK</span>
              <span className="text-vermilion text-xs" aria-hidden="true">♦</span>
            </h3>

            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 xl:grid-cols-1 gap-3 font-body text-xs text-warm-cream/85">
              {/* Date & Time */}
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-royal-maroon/30 border border-antique-gold/20">
                <Calendar className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-warm-cream">{eventData.dateDisplay}</span>
                  <span className="text-[10px] text-warm-cream/70 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-bright-gold shrink-0" />
                    <span>{eventData.timeDisplay}</span>
                  </span>
                </div>
              </div>

              {/* Venue */}
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-royal-maroon/30 border border-antique-gold/20">
                <MapPin className="w-4 h-4 text-bright-gold shrink-0 mt-0.5" />
                <div className="flex flex-col min-w-0">
                  <span className="font-bold text-warm-cream leading-tight">
                    {eventData.business.name}
                  </span>
                  <span className="text-[10px] text-warm-cream/70 mt-0.5">
                    {eventData.business.address.display}
                  </span>
                  <span className="text-[10px] text-warm-cream/70 mt-0.5">
                    {eventData.venue.addressNote}
                  </span>
                </div>
              </div>

              {/* Contact Direct Links & Official Social */}
              <div className="pt-1 space-y-1.5 text-[11px] min-[420px]:col-span-2 xl:col-span-1">
                <a
                  href={`tel:${eventData.contacts.phones[0].replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 hover:text-bright-gold transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-bright-gold shrink-0" />
                  <span>{eventData.contacts.phones[0]}</span>
                </a>
                <a
                  href={`mailto:${eventData.contacts.emails[0]}`}
                  className="flex items-center gap-2 hover:text-bright-gold transition-colors break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-bright-gold shrink-0" />
                  <span>{eventData.contacts.emails[0]}</span>
                </a>
                {eventData.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-bright-gold/90 hover:text-bright-gold transition-colors font-semibold"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-bright-gold shrink-0 fill-none stroke-current"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>Official {social.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar with Regulatory Provenance & Copyright */}
        <div className="pt-8 border-t border-antique-gold/20 flex flex-col items-center text-center gap-2 text-xs font-body text-warm-cream/60">
          <p className="max-w-3xl leading-relaxed">
            © {eventData.year} {eventData.business.name}. All rights reserved.
            {eventData.business.legalName !== eventData.business.name && (
              <> Proprietor: {eventData.business.legalName}.</>
            )}
          </p>
          <p className="text-[10px] text-warm-cream/50 leading-relaxed">
            {eventData.business.address.display} · GSTIN: {eventData.business.gstin}
          </p>
          <p className="text-[10px] text-warm-cream/50 leading-relaxed max-w-3xl">
            By using this website or submitting a booking you agree to our{' '}
            <Link href="/terms-and-conditions" className="hover:text-bright-gold transition-colors underline underline-offset-2">
              Terms
            </Link>
            ,{' '}
            <Link href="/privacy-policy" className="hover:text-bright-gold transition-colors underline underline-offset-2">
              Privacy Policy
            </Link>{' '}
            and all{' '}
            <Link href="/policies" className="hover:text-bright-gold transition-colors underline underline-offset-2">
              Policies
            </Link>
            .
          </p>
        </div>

        {/* Website Watermark */}
        <div className="mt-6 pt-4 border-t border-antique-gold/10 text-center">
          <p className="text-[11px] sm:text-xs font-body tracking-wider text-warm-cream/50 uppercase">
            Website Powered by <span className="font-semibold text-bright-gold/80 hover:text-bright-gold transition-colors">Sarvin</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
