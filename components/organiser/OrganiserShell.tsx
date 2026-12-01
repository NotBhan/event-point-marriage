'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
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

interface NavGroup {
  heading: string;
  items: {
    label: string;
    href: string;
    match: (pathname: string, search: URLSearchParams) => boolean;
    icon: typeof LayoutDashboard;
  }[];
}

function OrganiserNavContent({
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

  const adminGroups: NavGroup[] = [
    {
      heading: 'Main Menu',
      items: [
        {
          label: 'Dashboard',
          href: '/organiser',
          match: (p, s) => p === '/organiser' && !s.get('view') && !s.get('contact'),
          icon: LayoutDashboard,
        },
        {
          label: 'Customer List',
          href: '/organiser?view=customers#admin-customer-list',
          match: (p, s) => p === '/organiser' && s.get('view') === 'customers',
          icon: Users,
        },
        {
          label: 'All Bookings',
          href: '/organiser?view=bookings#admin-customer-list',
          match: (p, s) => p === '/organiser' && s.get('view') === 'bookings',
          icon: ListChecks,
        },
        {
          label: 'Upcoming Events',
          href: '/organiser?view=upcoming#admin-customer-list',
          match: (p, s) => p === '/organiser' && s.get('view') === 'upcoming',
          icon: CalendarCheck,
        },
      ],
    },
    {
      heading: 'Customer Management',
      items: [
        {
          label: 'Not Contacted',
          href: '/organiser?contact=not-contacted#admin-customer-list',
          match: (p, s) => p === '/organiser' && s.get('contact') === 'not-contacted',
          icon: Clock,
        },
        {
          label: 'Contacted',
          href: '/organiser?contact=contacted#admin-customer-list',
          match: (p, s) => p === '/organiser' && s.get('contact') === 'contacted',
          icon: CheckCircle2,
        },
      ],
    },
    {
      heading: 'Booking Management',
      items: [
        {
          label: 'Organiser Admin',
          href: '/organiser/admin',
          match: (p) => p.startsWith('/organiser/admin'),
          icon: ShieldCheck,
        },
        {
          label: 'QR Scanner',
          href: '/organiser/scan',
          match: (p) => p.startsWith('/organiser/scan'),
          icon: QrCode,
        },
      ],
    },
  ];

  const scannerGroups: NavGroup[] = [
    {
      heading: 'Main Menu',
      items: [
        {
          label: 'Dashboard',
          href: '/organiser',
          match: (p) => p === '/organiser',
          icon: LayoutDashboard,
        },
      ],
    },
    {
      heading: 'Booking Management',
      items: [
        {
          label: 'QR Scanner',
          href: '/organiser/scan',
          match: (p) => p.startsWith('/organiser/scan'),
          icon: QrCode,
        },
      ],
    },
  ];

  const groups = organiser.role === 'ADMIN' ? adminGroups : scannerGroups;

  return (
    <div className="flex flex-col h-full justify-between gap-6">
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.heading} className="space-y-1.5">
            <div className="px-3 text-[10px] font-body font-bold uppercase tracking-[0.14em] text-bright-gold">
              {group.heading}
            </div>
            <nav className="space-y-1" aria-label={group.heading}>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = item.match(pathname, searchParams);
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-body font-semibold transition-colors ${
                      active
                        ? 'bg-[#6B1D2F] text-[#FAF6F0] border border-antique-gold/60 shadow-sm'
                        : 'text-warm-cream hover:bg-royal-maroon/80 border border-transparent'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#E5C98B]' : 'text-[#6B1D2F]'}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>

      <div className="pt-4 border-t border-antique-gold/30 space-y-2">
        <div className="px-3 text-[10px] font-body font-bold uppercase tracking-[0.14em] text-muted-cream">
          Account
        </div>
        <div className="px-3 py-2 rounded-xl bg-royal-maroon/60 border border-antique-gold/30 text-xs font-body">
          <div className="font-bold text-[#3B121D] truncate">{organiser.name}</div>
          <div className="text-[11px] text-muted-cream">
            {organiser.gateId} · {organiser.role.replace('_', ' ')}
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-vermilion/40 bg-card-surface hover:bg-royal-maroon text-[#6B1D2F] text-xs font-body font-bold cursor-pointer disabled:opacity-50"
        >
          <LogOut className="w-4 h-4" />
          <span>{isLoggingOut ? 'Signing out…' : 'Logout'}</span>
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

  return (
    <div className="min-h-screen bg-deep-plum text-warm-cream overflow-x-clip">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-antique-gold/40 bg-[#2B0C16] text-[#FAF6F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-display text-xl sm:text-2xl tracking-wide text-[#E5C98B] uppercase font-bold truncate">
              Event Point Ranchi · Organiser
            </div>
            <div className="text-[11px] text-[#FAF6F0]/75 font-body truncate">
              {organiser.name} · {organiser.gateId} · {organiser.role.replace('_', ' ')}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="hidden lg:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#C6A76D]/50 bg-[#3B1320] hover:bg-[#521322] text-[#FAF6F0] text-xs font-body font-bold cursor-pointer disabled:opacity-50"
            >
              <LogOut className="w-3.5 h-3.5 text-[#E5C98B]" />
              <span>{isLoggingOut ? 'Signing out…' : 'Sign out'}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden p-2.5 rounded-xl border border-[#C6A76D]/50 bg-[#3B1320] text-[#E5C98B]"
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close organiser menu' : 'Open organiser menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Collapsible Navigation */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-antique-gold/40 bg-card-surface px-4 py-4 shadow-md">
          <Suspense fallback={null}>
            <OrganiserNavContent
              organiser={organiser}
              onNavigate={() => setMobileOpen(false)}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          </Suspense>
        </div>
      )}

      {/* Desktop Sidebar + Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:block lg:col-span-3 sticky top-22 rounded-2xl bg-card-surface border border-antique-gold/40 shadow-sm p-4">
          <Suspense fallback={null}>
            <OrganiserNavContent
              organiser={organiser}
              onLogout={handleLogout}
              isLoggingOut={isLoggingOut}
            />
          </Suspense>
        </aside>

        <main className="lg:col-span-9 min-w-0">{children}</main>
      </div>
    </div>
  );
}
