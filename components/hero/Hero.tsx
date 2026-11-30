import React from 'react';
import Image from 'next/image';
import HeroTitle from './HeroTitle';
import HeroCTA from './HeroCTA';
import InnerPosterCard from '../decorations/InnerPosterCard';
import HeroScrollAnimation from './HeroScrollAnimation';

/**
 * Hero - Pure React Server Component (RSC)
 * Renders the Event Point Ranchi wedding planning & mandap setup hero.
 */
export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full hero-wrapper-sticky bg-[#240B14] text-[#FAF6F0]"
      aria-label="Hero Section - Event Point Ranchi"
    >
      {/* 100svh CSS-Sticky Stage (Zero pin-spacer, zero layout jumps) */}
      <div
        id="hero-stage"
        className="hero-stage-sticky flex flex-col justify-between pt-16 md:pt-[72px] lg:pt-20 pb-4 sm:pb-6 px-3 sm:px-6"
      >
        {/* Source Mandap Hero Banner Backdrop */}
        <Image
          src="/images/mandap/banner-hero.webp"
          alt="Wedding mandap and stage setup by Event Point Ranchi"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45 pointer-events-none"
        />

        {/* Subtle Wine & Charcoal Editorial Vignette for Crisp Readability */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 85% 75% at 50% 44%, rgba(36, 11, 20, 0.62) 0%, rgba(24, 8, 14, 0.84) 74%, rgba(24, 8, 14, 0.94) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Fine Champagne Keyline Frame */}
        <InnerPosterCard />

        {/* Central Wedding Typography & Action Buttons */}
        <div className="relative z-30 my-auto flex flex-col items-center justify-center pt-6 sm:pt-10 md:pt-12">
          <div id="hero-title">
            <HeroTitle />
          </div>
          <div id="hero-cta" className="mt-5 sm:mt-6 md:mt-8">
            <HeroCTA />
          </div>
        </div>

        {/* Soft Bottom Transition into Warm Ivory */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-deep-plum via-deep-plum/60 to-transparent z-15 pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Client Island: Attached post-paint for GSAP ScrollTrigger enhancement */}
      <HeroScrollAnimation />
    </section>
  );
}
