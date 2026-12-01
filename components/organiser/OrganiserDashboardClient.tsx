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
}

export default function OrganiserDashboardClient({
  organiserName,
  gateId,
  initialBookings,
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
    const totalBookings = bookings.length;
    const uniqueCustomers = new Set(
      bookings.map((b) => `${b.phone.trim()}|${(b.email || '').trim().toLowerCase()}`)
    ).size;
    const contactedCount = bookings.filter((b) => b.contacted).length;
    const notContactedCount = bookings.filter((b) => !b.contacted).length;
    const upcomingCount = bookings.filter((b) => b.status === 'CONFIRMED').length;
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const recentCount = bookings.filter((b) => new Date(b.createdAt).getTime() >= sevenDaysAgo).length;

    return {
      totalBookings,
      uniqueCustomers,
      contactedCount,
      notContactedCount,
      upcomingCount,
      recentCount,
    };
  }, [bookings]);

  const cards = [
    { label: 'Total Bookings', value: stats.totalBookings, icon: ListChecks, tone: 'text-[#3B121D]' },
    { label: 'Total Customers', value: stats.uniqueCustomers, icon: Users, tone: 'text-[#3B121D]' },
    { label: 'Contacted Customers', value: stats.contactedCount, icon: CheckCircle2, tone: 'text-[#2E472D]' },
    { label: 'Not Contacted Customers', value: stats.notContactedCount, icon: Clock, tone: 'text-[#6B1D2F]' },
    { label: 'Upcoming Events', value: stats.upcomingCount, icon: CalendarCheck, tone: 'text-[#3B121D]' },
    { label: 'Recent Bookings (7d)', value: stats.recentCount, icon: ShieldCheck, tone: 'text-[#8B6930]' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-2xl bg-card-surface border border-antique-gold/40 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="text-[11px] font-body font-bold uppercase tracking-[0.14em] text-bright-gold">
            Marriage Planning Operations
          </div>
          <h1 className="font-display text-3xl sm:text-4xl text-[#3B121D] font-bold tracking-tight">
            Welcome, {organiserName}
          </h1>
          <p className="text-xs sm:text-sm text-muted-cream font-body mt-1">
            Studio Desk <strong className="text-warm-cream">{gateId}</strong> · Role{' '}
            <strong className="text-warm-cream">ADMIN</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/organiser/scan"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] text-xs font-body font-bold uppercase tracking-wider border border-antique-gold/60"
          >
            <QrCode className="w-4 h-4 text-[#E5C98B]" />
            <span>QR Scanner</span>
          </Link>
          <Link
            href="/organiser/admin"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-royal-maroon hover:bg-royal-maroon/80 text-warm-cream text-xs font-body font-bold uppercase tracking-wider border border-antique-gold/50"
          >
            <ShieldCheck className="w-4 h-4 text-[#6B1D2F]" />
            <span>Organiser Accounts</span>
          </Link>
        </div>
      </section>

      {/* 6 Real-Data Summary Cards */}
      <section aria-label="Booking Summary Metrics" className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl bg-card-surface border border-antique-gold/40 shadow-sm p-4 sm:p-5 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider font-body font-bold text-muted-cream">
                  {card.label}
                </span>
                <Icon className={`w-4 h-4 shrink-0 ${card.tone}`} />
              </div>
              <div className={`font-display text-3xl sm:text-4xl font-bold ${card.tone}`}>
                {card.value}
              </div>
            </div>
          );
        })}
      </section>

      {message && (
        <div
          id="dashboard-message"
          data-kind={message.kind}
          className={`flex items-start gap-2 p-3 rounded-xl border text-sm font-body ${
            message.kind === 'error'
              ? 'bg-[#FDF3E7] border-[#6B1D2F]/40 text-[#6B1D2F]'
              : 'bg-[#E9EFE7] border-[#6D7F6B]/50 text-[#2E472D]'
          }`}
        >
          {message.kind === 'error' && <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Main Customer Management Feature */}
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
