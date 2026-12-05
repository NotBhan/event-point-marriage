import Link from 'next/link';
import { Suspense } from 'react';
import { prisma } from '@/lib/db';
import { getActiveOrganiserFromRequest } from '@/lib/organiser-auth';
import OrganiserDashboardClient from '@/components/organiser/OrganiserDashboardClient';
import { QrCode, WifiOff } from 'lucide-react';
import { getRollingWindowStartMs } from '@/lib/time';

export const dynamic = 'force-dynamic';

export default async function OrganiserDashboardPage() {
  const organiser = await getActiveOrganiserFromRequest();
  if (!organiser) return null;

  if (organiser.role === 'ADMIN') {
    const rollingWindowStartMs = getRollingWindowStartMs(7);
    const bookings = await prisma.booking.findMany({
      include: { pass: true },
      orderBy: { createdAt: 'desc' },
      take: 200,
    });

    const serialized = bookings.map((b) => ({
      bookingId: b.publicId,
      fullName: b.fullName,
      phone: b.phone,
      email: b.email,
      city: b.city || 'Ranchi',
      packageName: b.pass.name,
      mandapId: b.mandapId ?? null,
      mandapName: b.mandapName ?? null,
      stageId: b.stageId ?? null,
      stageName: b.stageName ?? null,
      unitPrice: b.unitPrice,
      totalAmount: b.totalAmount,
      status: b.status,
      contacted: b.contacted,
      contactedAt: b.contactedAt ? b.contactedAt.toISOString() : null,
      contactedBy: b.contactedBy ?? null,
      sheetSyncStatus: b.sheetSyncStatus,
      eventDate: b.eventDate ? b.eventDate.toISOString() : null,
      eventType: b.eventType ?? null,
      guestCount: b.guestCount ?? null,
      venue: b.venue ?? null,
      notes: b.notes ?? null,
      createdAt: b.createdAt.toISOString(),
    }));

    return (
      <Suspense fallback={null}>
        <OrganiserDashboardClient
          organiserName={organiser.name}
          gateId={organiser.gateId}
          initialBookings={serialized}
          recentCutoffMs={rollingWindowStartMs}
        />
      </Suspense>
    );
  }

  // ENTRY_SCANNER view: no customer list or admin booking data exposed
  const [totalCheckedIn, checkedInByMe] = await Promise.all([
    prisma.booking.count({ where: { checkInStatus: 'CHECKED_IN' } }),
    prisma.booking.count({
      where: { checkInStatus: 'CHECKED_IN', checkedInById: organiser.organiserId },
    }),
  ]);

  return (
    <div className="space-y-6">
      <section className="bg-card-surface border border-antique-gold/40 rounded-2xl p-5 shadow-sm">
        <h1 className="font-display text-3xl tracking-wide text-[#3B121D] uppercase font-bold">
          Welcome, {organiser.name}
        </h1>
        <p className="text-sm text-muted-cream font-body mt-1">
          Desk <span className="font-bold text-warm-cream">{organiser.gateId}</span> · Role{' '}
          <span className="font-bold text-warm-cream uppercase">{organiser.role.replace('_', ' ')}</span>
        </p>
      </section>

      <section className="grid grid-cols-2 gap-4">
        <div className="bg-card-surface border border-antique-gold/40 rounded-2xl p-5 shadow-sm">
          <div className="text-xs uppercase tracking-wider text-muted-cream font-body">
            QR Codes Verified (Total)
          </div>
          <div className="font-display text-4xl text-[#3B121D] font-bold mt-1">{totalCheckedIn}</div>
        </div>
        <div className="bg-card-surface border border-antique-gold/40 rounded-2xl p-5 shadow-sm">
          <div className="text-xs uppercase tracking-wider text-muted-cream font-body">
            Verified By You
          </div>
          <div className="font-display text-4xl text-[#3B121D] font-bold mt-1">{checkedInByMe}</div>
        </div>
      </section>

      <section>
        <Link
          href="/organiser/scan"
          className="flex items-center gap-4 p-5 rounded-2xl bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] border border-antique-gold/70 shadow-sm"
        >
          <QrCode className="w-8 h-8 text-[#E5C98B]" />
          <div>
            <div className="font-display text-xl tracking-wider uppercase font-bold">Open QR Scanner</div>
            <div className="text-xs font-body text-[#FAF6F0]/85">
              Verify booking QR code and view customer details
            </div>
          </div>
        </Link>
      </section>

      <section className="flex items-start gap-3 p-4 rounded-2xl bg-card-surface border border-antique-gold/30 text-xs font-body text-muted-cream">
        <WifiOff className="w-4 h-4 text-[#6B1D2F] shrink-0 mt-0.5" />
        <p>
          QR verification is online-only. Ensure an active internet connection before scanning customer receipts.
        </p>
      </section>
    </div>
  );
}
