'use client';

import React, { useEffect, useRef } from 'react';
import { loadGsap } from '@/lib/gsap-loader';
import { Music, Disc, Utensils, Heart, Flame } from 'lucide-react';

export default function ExperienceMosaic() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const mosaicFrameRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLElement>(null);
  const card2Ref = useRef<HTMLElement>(null);
  const card3Ref = useRef<HTMLElement>(null);
  const card4Ref = useRef<HTMLElement>(null);
  const card5Ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    let isCleanedUp = false;
    let cleanupFn: (() => void) | undefined;

    const initAnimation = () => {
      loadGsap().then(({ gsap }) => {
        if (isCleanedUp || !sectionRef.current) return;

        const mm = gsap.matchMedia();

        // 1. Reduced Motion Preference
        mm.add('(prefers-reduced-motion: reduce)', () => {
          gsap.set(
            [
              headerRef.current,
              mosaicFrameRef.current,
              card1Ref.current,
              card2Ref.current,
              card3Ref.current,
              card4Ref.current,
              card5Ref.current,
            ],
            { opacity: 1, clearProps: 'all' }
          );
        });

        // 2. Full Motion Pass: Unified Composition Reveal
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          // Set initial states
          if (headerRef.current) {
            gsap.set(headerRef.current, { opacity: 0, y: 20 });
          }
          if (mosaicFrameRef.current) {
            gsap.set(mosaicFrameRef.current, { opacity: 0, scale: 0.98 });
          }

          if (card1Ref.current) gsap.set(card1Ref.current, { opacity: 0, y: 20 });
          if (card2Ref.current) gsap.set(card2Ref.current, { opacity: 0, y: 26 });
          if (card3Ref.current) gsap.set(card3Ref.current, { opacity: 0, y: 22 });
          if (card4Ref.current) gsap.set(card4Ref.current, { opacity: 0, y: 26 });
          if (card5Ref.current) gsap.set(card5Ref.current, { opacity: 0, y: 22 });

          const indices = sectionRef.current?.querySelectorAll('.card-index');
          if (indices && indices.length) {
            gsap.set(indices, { opacity: 0, y: -6 });
          }

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 88%',
              end: 'top 20%',
              toggleActions: 'play none none none',
            },
          });

          // Header reveals
          if (headerRef.current) {
            tl.to(headerRef.current, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 0);
          }

          // Framing container reveals
          if (mosaicFrameRef.current) {
            tl.to(mosaicFrameRef.current, { opacity: 1, scale: 1, duration: 0.45, ease: 'power2.out' }, 0.04);
          }

          // Feature Panel 01 establishes composition anchor
          if (card1Ref.current) {
            tl.to(
              card1Ref.current,
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power3.out',
              },
              0.08
            );
          }

          // Panel 02 arrives
          if (card2Ref.current) {
            tl.to(
              card2Ref.current,
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                ease: 'power3.out',
              },
              0.12
            );
          }

          // Base Trio (03, 04, 05) arrive together as a foundation
          const bottomCards = [card3Ref.current, card4Ref.current, card5Ref.current].filter(Boolean) as HTMLElement[];
          if (bottomCards.length) {
            tl.to(
              bottomCards,
              {
                opacity: 1,
                y: 0,
                duration: 0.4,
                stagger: 0.06,
                ease: 'power2.out',
              },
              0.16
            );
          }

          // Internal numerals animate into place
          if (indices && indices.length) {
            tl.to(
              indices,
              {
                opacity: 0.85,
                y: 0,
                duration: 0.35,
                stagger: 0.04,
                ease: 'power1.out',
              },
              0.2
            );
          }
        });

        cleanupFn = () => mm.revert();
      });
    };

    if (typeof window !== 'undefined') {
      if ('requestIdleCallback' in window) {
        const handle = window.requestIdleCallback(initAnimation, { timeout: 2000 });
        return () => {
          isCleanedUp = true;
          window.cancelIdleCallback(handle);
          if (cleanupFn) cleanupFn();
        };
      } else {
        const timer = setTimeout(initAnimation, 150);
        return () => {
          isCleanedUp = true;
          clearTimeout(timer);
          if (cleanupFn) cleanupFn();
        };
      }
    }

    return () => {
      isCleanedUp = true;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mosaic"
      className="relative z-20 bg-deep-plum py-20 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-12 border-t border-antique-gold/20"
      aria-label="Mandap, Stage & Equipment Collection"
    >
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 mb-3 text-bright-gold text-xs sm:text-sm font-body tracking-[0.12em] uppercase font-bold">
              <span className="text-vermilion">♦</span>
              <span>02 / MANDAP · STAGE · EQUIPMENT</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-[#3B121D] font-bold tracking-tight uppercase">
              CEREMONY <span className="text-bright-gold drop-shadow-[0_2px_18px_rgba(243,198,76,0.35)]">MANDAPS</span>{' '}
              &amp; STAGES
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-warm-cream/80 max-w-md">
            Traditional, floral and contemporary mandaps, reception stages, and event equipment — planned and delivered by one Ranchi team.
          </p>
        </div>

        {/* ONE UNIFIED FESTIVAL COMPOSITION: Shared Architectural Frame */}
        <div
          ref={mosaicFrameRef}
          className="relative p-3 sm:p-4 rounded-3xl bg-gradient-to-br from-royal-maroon/30 via-deep-plum/80 to-royal-maroon/20 border-2 border-antique-gold/40 shadow-[0_24px_70px_rgba(0,0,0,0.7)]"
        >
          {/* Ornamental Outer Corner Brackets */}
          <span className="absolute top-2 left-2 text-bright-gold text-xs pointer-events-none select-none">♦</span>
          <span className="absolute top-2 right-2 text-bright-gold text-xs pointer-events-none select-none">♦</span>
          <span className="absolute bottom-2 left-2 text-bright-gold text-xs pointer-events-none select-none">♦</span>
          <span className="absolute bottom-2 right-2 text-bright-gold text-xs pointer-events-none select-none">♦</span>

          {/* Unified Mosaic Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
            {/* ============================================================== */}
            {/* PANEL 01: HERITAGE ROYAL DÉCOR (Grand Dominant Anchor, Col 7)   */}
            {/* ============================================================== */}
            <article
              ref={card1Ref}
              className="md:col-span-7 relative rounded-2xl bg-gradient-to-br from-royal-maroon/80 via-card-surface to-royal-maroon/50 border border-antique-gold/50 p-7 sm:p-10 flex flex-col justify-between overflow-hidden group hover:border-bright-gold transition-[border-color,box-shadow] duration-200 shadow-xl min-h-[360px] sm:min-h-[420px]"
            >
              {/* Grand Numeral Watermark in Background */}
              <span className="card-index absolute -bottom-6 right-2 font-display text-[11rem] sm:text-[14rem] text-antique-gold/10 leading-none select-none pointer-events-none font-black">
                01
              </span>

              {/* Ambient Radial Lighting Accent */}
              <div className="absolute top-0 right-0 w-96 h-96 bg-vermilion/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-deep-plum/90 border border-antique-gold/60 text-bright-gold text-xs font-body font-bold uppercase tracking-wider shadow-sm">
                    <Flame className="w-3.5 h-3.5 text-vermilion" />
                    <span>MANDAP COLLECTION · 01</span>
                  </div>
                  <span className="font-display text-4xl sm:text-5xl text-bright-gold/90 font-bold">
                    01
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl text-warm-cream tracking-tight uppercase mb-4 leading-[1.05] font-black">
                  ROYAL RAJPUTANA CARVED MANDAP
                </h3>
                <p className="font-body text-base sm:text-lg text-warm-cream/90 leading-relaxed max-w-xl font-light">
                  Hand-carved Shekhawati arches, brass inlay and deep maroon drapes create a stately backdrop for traditional pheras and family portraits.
                </p>
              </div>

              <div className="relative z-10 pt-6 mt-6 border-t border-antique-gold/30 flex flex-wrap gap-2 text-xs font-body text-warm-cream/90 font-medium">
                <span className="px-3 py-1.5 rounded-lg bg-deep-plum/90 border border-antique-gold/40">✦ Standard size: 20 × 20 × 14 ft</span>
                <span className="px-3 py-1.5 rounded-lg bg-deep-plum/90 border border-antique-gold/40">✦ Traditional Royal</span>
                <span className="px-3 py-1.5 rounded-lg bg-deep-plum/90 border border-antique-gold/40">✦ Floating Floral &amp; Temple Pillars</span>
              </div>
            </article>

            {/* ============================================================== */}
            {/* PANEL 02: TRADITIONAL & FUSION BEATS (Col 5)                    */}
            {/* ============================================================== */}
            <article
              ref={card2Ref}
              className="md:col-span-5 relative rounded-2xl bg-card-surface/95 border border-antique-gold/40 p-7 sm:p-9 flex flex-col justify-between overflow-hidden group hover:border-bright-gold transition-[border-color,box-shadow] duration-200 shadow-xl min-h-[360px] sm:min-h-[420px]"
            >
              {/* Background Numeral Watermark */}
              <span className="card-index absolute -bottom-6 right-2 font-display text-[9rem] sm:text-[11rem] text-antique-gold/10 leading-none select-none pointer-events-none font-black">
                02
              </span>

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-deep-plum border border-vermilion/60 text-vermilion text-xs font-body font-bold uppercase tracking-wider">
                    <Music className="w-3.5 h-3.5 text-vermilion" />
                    <span>PLANNED ATTRACTION · 02</span>
                  </div>
                  <span className="font-display text-3xl sm:text-4xl text-bright-gold/85 font-bold">
                    02
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-warm-cream tracking-tight uppercase mb-3 leading-tight font-black">
                  ROYAL FEASTS &amp; CATERING
                </h3>
                <p className="font-body text-sm sm:text-base text-warm-cream/80 leading-relaxed font-light">
                  Silver, Gold, and Platinum wedding banquets with live chaat, kebab, and dessert stations curated for every guest count.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-antique-gold/25 flex flex-wrap gap-2 text-xs font-body text-warm-cream/85">
                <span className="px-2.5 py-1 rounded-md bg-royal-maroon/70 border border-antique-gold/30">✦ Multi-Cuisine Live Counters</span>
                <span className="px-2.5 py-1 rounded-md bg-royal-maroon/70 border border-antique-gold/30">✦ Dedicated Service Brigade</span>
              </div>
            </article>

            {/* ============================================================== */}
            {/* PANEL 03: MANDAP & STAGE DESIGN (Col 4)                        */}
            {/* ============================================================== */}
            <article
              ref={card3Ref}
              className="md:col-span-4 relative rounded-2xl bg-card-surface/90 border border-antique-gold/35 p-6 sm:p-7 flex flex-col justify-between overflow-hidden group hover:border-bright-gold transition-[border-color,box-shadow] duration-200 shadow-md min-h-[290px]"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-plum border border-bright-gold/50 text-bright-gold text-[11px] font-body uppercase tracking-wider font-semibold">
                    <Disc className="w-3 h-3 text-bright-gold" />
                    <span>PLANNED · 03</span>
                  </div>
                  <span className="font-display text-2xl sm:text-3xl text-bright-gold/75 font-bold">
                    03
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl text-warm-cream tracking-wide uppercase mb-2 font-bold">
                  MANDAP &amp; STAGE DESIGN
                </h3>
                <p className="font-body text-xs sm:text-sm text-warm-cream/75 leading-relaxed font-light">
                  Handcrafted floral domes, carved pillars, and regal reception stages tailored to your wedding ceremonies.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-antique-gold/20 text-xs font-body text-bright-gold flex items-center gap-1.5">
                <span className="text-vermilion text-xs">♦</span>
                <span>Bespoke Ceremony Architecture</span>
              </div>
            </article>

            {/* ============================================================== */}
            {/* PANEL 04: PLANNED ENTERTAINMENT (Col 4)                          */}
            {/* ============================================================== */}
            <article
              ref={card4Ref}
              className="md:col-span-4 relative rounded-2xl bg-card-surface/90 border border-antique-gold/35 p-6 sm:p-7 flex flex-col justify-between overflow-hidden group hover:border-bright-gold transition-[border-color,box-shadow] duration-200 shadow-md min-h-[290px]"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-plum border border-vermilion/50 text-vermilion text-[11px] font-body uppercase tracking-wider font-semibold">
                    <Heart className="w-3 h-3 text-vermilion" />
                    <span>PLANNED · 04</span>
                  </div>
                  <span className="font-display text-2xl sm:text-3xl text-bright-gold/75 font-bold">
                    04
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl text-warm-cream tracking-wide uppercase mb-2 font-bold">
                  STAGE DESIGN STUDIO
                </h3>
                <p className="font-body text-xs sm:text-sm text-warm-cream/75 leading-relaxed font-light">
                  Majestic Royal Reception Stage (28 × 18 × 15 ft), Minimalist Geometric Floral Stage, and Grand Mughal Backdrop Stage.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-antique-gold/20 text-xs font-body text-bright-gold flex items-center gap-1.5">
                <span className="text-vermilion text-xs">✦</span>
                <span>Reception stages built for the photograph</span>
              </div>
            </article>

            {/* ============================================================== */}
            {/* PANEL 05: FURNITURE & EVENT EQUIPMENT (Col 4)                  */}
            {/* ============================================================== */}
            <article
              ref={card5Ref}
              className="md:col-span-4 relative rounded-2xl bg-card-surface/90 border border-antique-gold/35 p-6 sm:p-7 flex flex-col justify-between overflow-hidden group hover:border-bright-gold transition-[border-color,box-shadow] duration-200 shadow-md min-h-[290px]"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-deep-plum border border-amber-glow/60 text-amber-glow text-[11px] font-body uppercase tracking-wider font-semibold">
                    <Utensils className="w-3 h-3 text-amber-glow" />
                    <span>EQUIPMENT · 05</span>
                  </div>
                  <span className="font-display text-2xl sm:text-3xl text-bright-gold/75 font-bold">
                    05
                  </span>
                </div>

                <h3 className="font-display text-xl sm:text-2xl text-warm-cream tracking-wide uppercase mb-2 font-bold">
                  FURNITURE &amp; EVENT EQUIPMENT
                </h3>
                <p className="font-body text-xs sm:text-sm text-warm-cream/75 leading-relaxed font-light">
                  Ivory Padded Banquet Chairs, Maharaja High-Back Chairs, Round 10-Seater Banquet Tables, sofas and lighting.
                </p>
              </div>

              <div className="relative z-10 pt-4 border-t border-antique-gold/20 text-xs font-body text-bright-gold flex items-center gap-1.5">
                <span className="text-bright-gold text-xs">♦</span>
                <span>24 Equipment Items</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
