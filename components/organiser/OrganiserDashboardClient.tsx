'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  Clock,
  ListChecks,
  QrCode,
  ShieldCheck,
  Users,
} from 'lucide-react';
import CustomerManagementSection, { type AdminBookingItem } from './CustomerManagementSection';

interface OrganiserDashboardClientProps {
  organiserName: string;
  gateId: string;
  initialBookings: AdminBookingItem[];
  /** ms timestamp (server-computed) marking the start of the "last 7 days" window. */
  recentCutoffMs: number;
}

export default function OrganiserDashboardClient({
  organiserName,
  gateId,
  initialBookings,
  recentCutoffMs,
}: OrganiserDashboardClientProps) {
  const searchParams = useSearchParams();
  const [bookings, setBookings] = useState<AdminBookingItem[]>(initialBookings);
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);

  const contactParam = searchParams.get('contact');
  const viewParam = searchParams.get('view');

  const initialContactFilter: 'all' | 'contacted' | 'not-contacted' =
    contactParam === 'contacted' || contactParam === 'not-contacted' ? contactParam : 'all';

  const initialViewMode: 'customers' | 'bookings' | 'upcoming' =
    viewParam === 'bookings' || viewParam === 'upcoming' ? viewParam : 'customers';

  const stats = useMemo(() => {
    const uniqueCustomers = new Set(
      bookings.map((b) => `${b.phone.trim()}|${(b.email || '').trim().toLowerCase()}`)
    ).size;
    // recentCount relies on a post-mount cutoff so render stays pure.
    return {
      totalBookings: bookings.length,
      uniqueCustomers,
      contactedCount: bookings.filter((b) => b.contacted).length,
      notContactedCount: bookings.filter((b) => !b.contacted).length,
      upcomingCount: bookings.filter((b) => b.status === 'CONFIRMED').length,
      recentCount: bookings.filter((b) => new Date(b.createdAt).getTime() >= recentCutoffMs).length,
    };
  }, [bookings, recentCutoffMs]);

  const cards = [
    { label: 'Total Bookings', value: stats.totalBookings, icon: ListChecks, tone: 'text-[#3B121D]' },
    { label: 'Total Customers', value: stats.uniqueCustomers, icon: Users, tone: 'text-[#3B121D]' },
    { label: 'Contacted', value: stats.contactedCount, icon: CheckCircle2, tone: 'text-sage' },
    { label: 'Not Contacted', value: stats.notContactedCount, icon: Clock, tone: 'text-[#6B1D2F]' },
    { label: 'Confirmed Events', value: stats.upcomingCount, icon: CalendarCheck, tone: 'text-[#3B121D]' },
    { label: 'New · last 7 days', value: stats.recentCount, icon: ShieldCheck, tone: 'text-bright-gold' },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 rounded-2xl border border-antique-gold/40 bg-card-surface p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <p className="text-[11px] font-body font-bold uppercase tracking-[0.14em] text-bright-gold">
            Marriage Planning Operations
          </p>
          <h1 className="truncate font-display text-2xl font-bold tracking-tight text-[#3B121D] sm:text-4xl">
            Welcome, {organiserName}
          </h1>
          <p className="mt-1 text-xs font-body text-muted-cream sm:text-sm">
            Studio Desk <strong className="text-warm-cream">{gateId}</strong> · Role{' '}
            <strong className="text-warm-cream">ADMIN</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/organiser/scan"
            className="inline-flex items-center gap-2 rounded-xl border border-antique-gold/60 bg-[#6B1D2F] px-4 py-2.5 text-xs font-body font-bold uppercase tracking-wider text-[#FAF6F0] transition-colors hover:bg-[#521322]"
          >
            <QrCode className="h-4 w-4 text-[#E5C98B]" aria-hidden="true" />
            <span>QR Scanner</span>
          </Link>
          <Link
            href="/organiser/admin"
            className="inline-flex items-center gap-2 rounded-xl border border-antique-gold/50 bg-royal-maroon px-4 py-2.5 text-xs font-body font-bold uppercase tracking-wider text-warm-cream transition-colors hover:bg-royal-maroon/80"
          >
            <ShieldCheck className="h-4 w-4 text-[#6B1D2F]" aria-hidden="true" />
            <span>Staff Accounts</span>
          </Link>
        </div>
      </section>

      {/* Metric cards */}
      <section aria-label="Booking summary metrics" className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="flex flex-col justify-between gap-2 rounded-2xl border border-antique-gold/40 bg-card-surface p-4 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[10px] font-body font-bold uppercase leading-tight tracking-wider text-muted-cream sm:text-[11px]">
                  {card.label}
                </span>
                <Icon className={`h-4 w-4 shrink-0 ${card.tone}`} aria-hidden="true" />
              </div>
              <span className={`font-display text-3xl font-bold tabular-nums sm:text-4xl ${card.tone}`}>
                {card.value}
              </span>
            </div>
          );
        })}
      </section>

      {message && (
        <div
          id="dashboard-message"
          data-kind={message.kind}
          role={message.kind === 'error' ? 'alert' : 'status'}
          className={`flex items-start gap-2 rounded-xl border p-3 text-sm font-body ${
            message.kind === 'error'
              ? 'border-[#6B1D2F]/40 bg-[#FDF3E7] text-[#6B1D2F]'
              : 'border-[#6D7F6B]/50 bg-[#E9EFE7] text-[#2E472D]'
          }`}
        >
          {message.kind === 'error' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
          <span>{message.text}</span>
        </div>
      )}

      <CustomerManagementSection
        bookings={bookings}
        initialContactFilter={initialContactFilter}
        initialViewMode={initialViewMode}
        onBookingUpdated={(updated) =>
          setBookings((prev) => prev.map((b) => (b.bookingId === updated.bookingId ? updated : b)))
        }
        onError={(text) => setMessage({ kind: 'error', text })}
        onSuccess={(text) => setMessage({ kind: 'success', text })}
      />
    </div>
  );
}
