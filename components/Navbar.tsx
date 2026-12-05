'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { eventData } from '@/data/eventData';
import { Menu, X, Gem, Search } from 'lucide-react';
import { getLenisInstance } from '@/lib/lenis-instance';

/**
 * Navbar — Event Point Ranchi site masthead.
 *
 * Layout contract:
 * - Fixed, solid deep-wine band with a gold keyline (no translucency).
 * - Brand / links / actions collapse in that order as the viewport narrows:
 *   full (brand + centre links + 2 CTAs) → compact (brand + CTAs + menu) → drawer.
 * - Mobile drawer is keyboard-accessible, Escape-closable, and traps focus to its
 *   own links while open (no hover-only affordances anywhere).
 */

import { CATERING_ENABLED } from '@/lib/features';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Mandaps', href: '/mandaps' },
  { label: 'Stages', href: '/stages' },
  { label: 'Equipment', href: '/equipment' },
  { label: 'Services', href: '/services' },
  ...(CATERING_ENABLED ? [{ label: 'Catering', href: '/pricing' }] : []),
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the drawer on Escape, and lock background scroll while it is open.
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Route change should always dismiss the drawer. Adjusting state during render
  // (rather than in an effect) avoids an extra commit and the setState-in-effect
  // cascade rule.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (isOpen) setIsOpen(false);
  }

  const isActive = useCallback(
    (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href)),
    [pathname]
  );

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (href === pathname || (href === '/' && pathname === '/')) {
      const lenis = getLenisInstance();
      if (lenis) {
        lenis.scrollTo(0, { immediate: false, duration: 0.8 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <header
      id="main-masthead"
      className={`fixed inset-x-0 top-0 z-50 w-full bg-[#2B0C16] transition-[box-shadow,border-color] duration-200 ${
        isScrolled
          ? 'border-b border-antique-gold/45 shadow-[0_8px_28px_rgba(43,12,22,0.32)]'
          : 'border-b border-antique-gold/25 shadow-[0_2px_10px_rgba(43,12,22,0.16)]'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-3 sm:px-6 lg:h-20 lg:px-8"
      >
        {/* Brand */}
        <Link
          href="/"
          onClick={() => handleNavClick('/')}
          className="group flex shrink-0 items-center rounded-lg py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C98B]"
          aria-label={`${eventData.eventName} — Home`}
        >
          <span className="relative block h-8 w-[150px] sm:h-9 sm:w-[178px] md:h-10 md:w-[200px] lg:h-12 lg:w-[248px] transition-transform duration-200 group-hover:scale-[1.02]">
            <Image
              src="/images/client/raascdr/web/eventpoint-navbrand.webp"
              alt={`${eventData.eventName} — complete event solutions`}
              fill
              sizes="(max-width: 640px) 150px, (max-width: 768px) 178px, (max-width: 1024px) 200px, 248px"
              className="object-contain object-left"
              priority
            />
          </span>
        </Link>

        {/* Centre links — desktop only */}
        <ul className="hidden items-center gap-1 lg:flex xl:gap-2">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex items-center rounded-md px-2.5 py-2 font-body text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9C28E] xl:px-3 xl:text-xs ${
                    active ? 'text-[#E5C98B]' : 'text-[#FAF6F0]/85 hover:text-[#E5C98B]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#D9C28E] to-transparent transition-opacity ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Actions — second CTA hides below lg so tablets keep the brand roomy */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/find-pass"
            id="navbar-find-pass-cta"
            onClick={() => handleNavClick('/find-pass')}
            className="group hidden items-center justify-center gap-1.5 rounded-lg border border-antique-gold/60 bg-[#3B1320] px-3 py-2 text-[#E5C98B] transition-colors hover:border-[#E5C98B] hover:bg-[#4A1828] hover:text-[#FAF6F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C98B] sm:inline-flex lg:min-h-[44px] lg:px-4 lg:text-sm"
            aria-label="Find your existing booking"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden whitespace-nowrap font-display font-bold uppercase tracking-wider lg:inline">
              Find Booking
            </span>
          </Link>

          <Link
            href="/booking"
            id="navbar-booking-cta"
            onClick={() => handleNavClick('/booking')}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-antique-gold/75 bg-[#6B1D2F] px-3 py-2 text-[#FAF6F0] transition-colors hover:border-[#E5C98B] hover:bg-[#521322] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C98B] lg:min-h-[44px] lg:px-5 lg:text-base"
            aria-label="Plan your wedding event with Event Point Ranchi"
          >
            <Gem className="h-4 w-4 shrink-0 text-[#E5C98B]" aria-hidden="true" />
            <span className="whitespace-nowrap font-display text-xs font-bold uppercase tracking-wider">
              {eventData.ctas.primary}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-navbar-drawer"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#E5C98B] transition-colors hover:bg-[#3B1320] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C98B] lg:hidden"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-navbar-drawer"
        className={`lg:hidden overflow-hidden border-t border-antique-gold/25 bg-[#2B0C16] transition-[max-height,opacity] duration-300 ease-out ${
          isOpen ? 'max-h-[80svh] opacity-100' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="px-4 pb-6 pt-2 sm:px-6">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    tabIndex={isOpen ? 0 : -1}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center justify-between border-b border-antique-gold/15 px-1 font-display text-lg tracking-wide uppercase transition-colors ${
                      active ? 'text-[#E5C98B]' : 'text-[#FAF6F0] hover:text-[#E5C98B]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && <span className="text-xs text-[#E5C98B]">♦</span>}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-5 flex flex-col gap-2.5">
            <Link
              href="/booking"
              onClick={() => handleNavClick('/booking')}
              tabIndex={isOpen ? 0 : -1}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-antique-gold/75 bg-[#6B1D2F] px-5 text-[#FAF6F0] font-display text-base font-bold uppercase tracking-wider hover:bg-[#521322] transition-colors"
            >
              <Gem className="h-5 w-5 shrink-0 text-[#E5C98B]" aria-hidden="true" />
              <span>{eventData.ctas.primary}</span>
            </Link>

            <Link
              href="/find-pass"
              onClick={() => handleNavClick('/find-pass')}
              tabIndex={isOpen ? 0 : -1}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-antique-gold/60 bg-[#3B1320] px-5 text-[#E5C98B] font-display text-base font-bold uppercase tracking-wider hover:bg-[#4A1828] hover:text-[#FAF6F0] transition-colors"
            >
              <Search className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Find Booking</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
