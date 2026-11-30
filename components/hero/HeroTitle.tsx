import React from 'react';
import { eventData } from '@/data/eventData';

/**
 * HeroTitle - Official Raas Utsav 2026 Client Campaign Title Lockup
 *
 * Implements the authoritative visual hierarchy:
 * 1. Semantic <h1> for SEO & screen reader accessibility
 * 2. Eyebrow: "EVENT POINT PRESENTS" (small, restrained)
 * 3. Primary Title: "RAAS UTSAV 2026" (dominant focal point, foreground)
 *    backed by a subtle static deep-plum atmospheric safe zone
 * 4. Subtitle: "JHARKHAND'S GRANDEST DANDIYA NIGHT" (secondary)
 * 5. Campaign Motto: "DANCE • DEVOTION • CELEBRATION" (tertiary)
 * 6. Metadata Ribbon: Date, Time, Venue (opaque surface, high contrast)
 */
export default function HeroTitle() {
  return (
    <div className="relative z-30 flex flex-col items-center text-center px-3 sm:px-4 max-w-5xl mx-auto select-none">
      {/* 1. Accessible Semantic Heading (SEO & Screen Readers) */}
      <h1 className="sr-only">
        {eventData.eventName} {eventData.year} — {eventData.edition}
      </h1>

      {/* 2. Eyebrow */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3 max-w-full">
        <div className="h-[1px] w-6 sm:w-10 md:w-14 bg-gradient-to-r from-transparent to-[#C6A76D]/80" />
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#2B0C16]/85 border border-[#C6A76D]/55">
          <span className="font-body text-[10px] sm:text-xs tracking-[0.16em] text-[#E5C98B] uppercase font-semibold">
            {eventData.organizer.name}
          </span>
        </div>
        <div className="h-[1px] w-6 sm:w-10 md:w-14 bg-gradient-to-l from-transparent to-[#C6A76D]/80" />
      </div>

      {/* 3. Primary Serif Headline */}
      <div className="relative my-1.5 sm:my-2 max-w-full">
        <div
          className="flex flex-wrap items-baseline justify-center gap-x-2 leading-[1.06] tracking-tight font-display select-none opacity-100"
          style={{
            filter: 'drop-shadow(0 2px 14px rgba(0,0,0,0.65))',
          }}
        >
          <span className="text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-semibold text-[#FAF6F0]">
            Create the Wedding Setup You&apos;ve Always Imagined.
          </span>
        </div>
      </div>

      {/* 4. Subtitle */}
      <div className="flex flex-col items-center mt-2.5 sm:mt-3 mb-2">
        <h2 className="font-body text-sm sm:text-base md:text-lg text-[#EAE0D0] tracking-wide leading-relaxed font-normal max-w-2xl drop-shadow-[0_1px_6px_rgba(0,0,0,0.75)]">
          {eventData.heroSupportingText}
        </h2>
      </div>

      {/* 5. Service Pillars */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 text-[10px] sm:text-xs text-[#D9C28E] font-body tracking-[0.18em] uppercase font-semibold mb-4">
        <span>MANDAP</span>
        <span className="text-[#8A9A84]">•</span>
        <span>STAGE</span>
        <span className="text-[#8A9A84]">•</span>
        <span>EQUIPMENT</span>
      </div>

      {/* 6. Studio & Location Ribbon */}
      <div className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1.5 text-[11px] sm:text-xs text-[#FAF6F0] font-body border border-[#C6A76D]/50 py-2 px-4 sm:px-6 bg-[#2B0C16]/90 rounded-md shadow-sm mt-1 max-w-full">
        <span className="text-[#E5C98B] font-semibold tracking-wider">
          {eventData.dateDisplay}
        </span>
        <span className="text-[#C6A76D]/50 hidden sm:inline">|</span>
        <span className="font-medium tracking-wide text-[#FAF6F0]/90">
          {eventData.timeDisplay}
        </span>
        <span className="text-[#C6A76D]/50 hidden sm:inline">|</span>
        <span className="text-[#FAF6F0] font-medium tracking-wide">
          {eventData.venueDisplay}
        </span>
      </div>
    </div>
  );
}
