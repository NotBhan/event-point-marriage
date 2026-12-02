'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  LayoutDashboard,
  ListChecks,
  LogOut,
  Menu,
  QrCode,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

export interface OrganiserShellIdentity {
  name: string;
  role: 'ENTRY_SCANNER' | 'ADMIN';
  gateId: string;
}

interface NavItem {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
  match: (pathname: string, search: URLSearchParams) => boolean;
}

interface NavGroup {
  heading: string;
  items: NavItem[];
}

function buildGroups(role: OrganiserShellIdentity['role']): NavGroup[] {
  if (role !== 'ADMIN') {
    return [
      {
        heading: 'Workspace',
        items: [
          {
            label: 'Dashboard',
            href: '/organiser',
            icon: LayoutDashboard,
            match: (p) => p === '/organiser',
          },
          {
            label: 'QR Scanner',
            href: '/organiser/scan',
            icon: QrCode,
            match: (p) => p.startsWith('/organiser/scan'),
          },
        ],
      },
    ];
  }

  return [
    {
      heading: 'Overview',
      items: [
        {
          label: 'Dashboard',
          href: '/organiser',
          icon: LayoutDashboard,
          match: (p, s) => p === '/organiser' && !s.get('view') && !s.get('contact'),
        },
        {
          label: 'All Bookings',
          href: '/organiser?view=bookings#admin-customer-list',
          icon: ListChecks,
          match: (p, s) => p === '/organiser' && s.get('view') === 'bookings',
        },
        {
          label: 'Upcoming Events',
          href: '/organiser?view=upcoming#admin-customer-list',
          icon: CalendarCheck,
          match: (p, s) => p === '/organiser' && s.get('view') === 'upcoming',
        },
      ],
    },
    {
      heading: 'Customers',
      items: [
        {
          label: 'Customer List',
          href: '/organiser?view=customers#admin-customer-list',
          icon: Users,
          match: (p, s) => p === '/organiser' && s.get('view') === 'customers',
        },
        {
          label: 'Not Contacted',
          href: '/organiser?contact=not-contacted#admin-customer-list',
          icon: Clock,
          match: (p, s) => p === '/organiser' && s.get('contact') === 'not-contacted',
        },
        {
          label: 'Contacted',
          href: '/organiser?contact=contacted#admin-customer-list',
          icon: CheckCircle2,
          match: (p, s) => p === '/organiser' && s.get('contact') === 'contacted',
        },
      ],
    },
    {
      heading: 'Operations',
      items: [
        {
          label: 'Staff Accounts',
          href: '/organiser/admin',
          icon: ShieldCheck,
          match: (p) => p.startsWith('/organiser/admin'),
        },
        {
          label: 'QR Scanner',
          href: '/organiser/scan',
          icon: QrCode,
          match: (p) => p.startsWith('/organiser/scan'),
        },
      ],
    },
  ];
}

function SidebarContent({
  organiser,
  onNavigate,
  onLogout,
  isLoggingOut,
}: {
  organiser: OrganiserShellIdentity;
  onNavigate?: () => void;
  onLogout: () => void;
  isLoggingOut: boolean;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const groups = buildGroups(organiser.role);
  const roleLabel = organiser.role === 'ADMIN' ? 'Administrator' : 'Entry Scanner';

  return (
    <div className="flex h-full flex-col gap-6">
      <div className="space-y-6">
        {groups.map((group) => (
          <div key={group.heading} className="space-y-1">
            <p className="px-3 pb-1 text-[10px] font-body font-bold uppercase tracking-[0.16em] text-muted-cream">
              {group.heading}
            </p>
            <nav aria-label={group.heading} className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = item.match(pathname, searchParams);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-body font-semibold transition-colors ${
                      active
                        ? 'bg-[#6B1D2F] text-[#FAF6F0] shadow-sm'
                        : 'text-warm-cream hover:bg-royal-maroon'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${active ? 'text-[#E5C98B]' : 'text-[#6B1D2F]'}`}
                      aria-hidden="true"
                    />
                    <span className="truncate">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className="mt-auto space-y-3 border-t border-antique-gold/30 pt-4">
        <div className="rounded-xl border border-antique-gold/30 bg-royal-maroon/60 px-3 py-2.5">
          <p className="truncate text-sm font-body font-bold text-[#3B121D]">{organiser.name}</p>
          <p className="text-[11px] font-body text-muted-cream">
            {organiser.gateId} · {roleLabel}
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#6B1D2F]/40 bg-card-surface px-3 py-2.5 text-sm font-body font-bold text-[#6B1D2F] transition-colors hover:bg-royal-maroon disabled:opacity-50"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>{isLoggingOut ? 'Signing out…' : 'Sign out'}</span>
        </button>
      </div>
    </div>
  );
}

export default function OrganiserShell({
  organiser,
  children,
}: {
  organiser: OrganiserShellIdentity;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);
    try {
      await fetch('/api/organiser/logout', { method: 'POST' });
    } finally {
      router.replace('/organiser/login');
      router.refresh();
    }
  };

  const roleLabel = organiser.role === 'ADMIN' ? 'Administrator' : 'Entry Scanner';

  return (
    <div className="min-h-screen bg-deep-plum text-warm-cream">
      <header className="sticky top-0 z-40 border-b border-antique-gold/40 bg-[#2B0C16] text-[#FAF6F0]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C6A76D]/40 bg-[#3B1320] text-[#E5C98B] sm:flex">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-bold uppercase tracking-wide text-[#E5C98B] sm:text-xl">
                Event Point · Organiser
              </p>
              <p className="truncate text-[11px] font-body text-[#FAF6F0]/70">
                {organiser.name} · {organiser.gateId} · {roleLabel}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="hidden items-center gap-1.5 rounded-xl border border-[#C6A76D]/50 bg-[#3B1320] px-3.5 py-2 text-xs font-body font-bold text-[#FAF6F0] transition-colors hover:bg-[#521322] disabled:opacity-50 lg:inline-flex"
            >
              <LogOut className="h-3.5 w-3.5 text-[#E5C98B]" aria-hidden="true" />
              <span>{isLoggingOut ? 'Signing out…' : 'Sign out'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="organiser-mobile-nav"
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#C6A76D]/50 bg-[#3B1320] text-[#E5C98B] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="organiser-mobile-nav"
          className="border-b border-antique-gold/40 bg-card-surface px-4 py-5 shadow-md lg:hidden"
        >
          <Suspense fallback={null}>
            <SidebarContent
              organiser={organiser}
              onNavigate={() => setMobileOpen(false)}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          </Suspense>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-3 py-5 sm:px-6 lg:grid-cols-[260px_1fr] lg:py-6">
        <aside className="sticky top-[4.5rem] hidden self-start rounded-2xl border border-antique-gold/40 bg-card-surface p-4 shadow-sm lg:block">
          <Suspense fallback={null}>
            <SidebarContent
              organiser={organiser}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          </Suspense>
        </aside>

        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
