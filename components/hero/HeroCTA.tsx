import React from 'react';
import Link from 'next/link';
import { eventData } from '@/data/eventData';
import { Ticket, ArrowRight } from 'lucide-react';

interface HeroCTAProps {
  className?: string;
}

/**
 * HeroCTA - Poster Campaign Ticket Badges
 *
 * Designed to feel like authentic printed festival campaign tickets/badges
 * rather than generic web SaaS buttons:
 * - Primary "BOOK A PASS": Bold festival badge with ticket-stub styling,
 *   gold border keyline, and radiant festive gradient.
 * - Secondary "EXPLORE EVENT": Visually quieter editorial frame button.
 */
export default function HeroCTA({ className = '' }: HeroCTAProps) {
  return (
    <div
      className={`relative z-30 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-xl mx-auto px-4 ${className}`}
    >
      {/* Primary CTA: Solid Burgundy */}
      <Link
        href="/booking"
        id="hero-primary-cta"
        className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3 sm:py-3.5 min-h-[46px] sm:min-h-[48px] whitespace-nowrap shrink-0 rounded-lg bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] font-display text-base sm:text-lg tracking-wider uppercase shadow-md border border-[#C6A76D]/75 transition-colors duration-200 hover:border-[#E5C98B] focus:outline-none focus:ring-2 focus:ring-[#E5C98B] focus:ring-offset-2 focus:ring-offset-[#240B14] cursor-pointer"
        aria-label="Book a marriage planning consultation"
      >
        <Ticket className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5C98B] transition-transform duration-300 group-hover:rotate-6 shrink-0" />
        <span className="whitespace-nowrap font-semibold">{eventData.ctas.primary}</span>
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 shrink-0" />
      </Link>

      {/* Secondary CTA: Refined Editorial Action */}
      <Link
        href="/services"
        id="hero-secondary-cta"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3.5 min-h-[44px] sm:min-h-[48px] whitespace-nowrap shrink-0 rounded-lg bg-[#2B0C16]/85 hover:bg-[#3B1320] text-[#FAF6F0] hover:text-[#E5C98B] font-display text-sm sm:text-base tracking-widest uppercase border border-[#C6A76D]/60 hover:border-[#E5C98B] shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#FAF6F0] focus:ring-offset-2 focus:ring-offset-[#240B14] cursor-pointer"
        aria-label="Explore marriage planning services"
      >
        <span className="whitespace-nowrap font-medium">{eventData.ctas.secondary}</span>
      </Link>
    </div>
  );
}
