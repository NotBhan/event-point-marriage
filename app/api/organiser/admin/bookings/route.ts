import 'server-only';
import { prisma } from '@/lib/db';
import {
  formatOrganiserDisplayIdentity,
  getActiveOrganiserFromRequest,
} from '@/lib/organiser-auth';
import { isSameOriginRequest } from '@/lib/request-origin';
import { syncBookingToSheets } from '@/lib/sheets';

function unauthorized() {
  return Response.json(
    { success: false, code: 'ORGANISER_SESSION_EXPIRED', error: 'Organiser session required.' },
    { status: 401 }
  );
}

function forbidden() {
  return Response.json(
    { success: false, code: 'FORBIDDEN', error: 'Administrator privileges are required.' },
    { status: 403 }
  );
}

async function requireAdmin() {
  const organiser = await getActiveOrganiserFromRequest();
  if (!organiser) return { error: unauthorized() as Response, organiser: null };
  if (organiser.role !== 'ADMIN') return { error: forbidden() as Response, organiser: null };
  return { error: null, organiser };
}

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const bookings = await prisma.booking.findMany({
    include: { pass: true },
    orderBy: { createdAt: 'desc' },
    take: 200,
  });

  return Response.json({
    success: true,
    bookings: bookings.map((b) => ({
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
    })),
  });
}

export async function PATCH(req: Request) {
  const { error, organiser } = await requireAdmin();
  if (error || !organiser) return error;

  if (!isSameOriginRequest(req)) {
    return Response.json(
      { success: false, code: 'ORIGIN_REJECTED', error: 'Request origin validation failed.' },
      { status: 403 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json(
      { success: false, code: 'INVALID_REQUEST', error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const bookingId = typeof body.bookingId === 'string' ? body.bookingId.trim() : '';
  if (!bookingId) {
    return Response.json(
      { success: false, code: 'INVALID_BOOKING_ID', error: 'Booking ID is required.' },
      { status: 400 }
    );
  }

  if (typeof body.contacted !== 'boolean') {
    return Response.json(
      { success: false, code: 'INVALID_CONTACTED', error: 'contacted must be a boolean.' },
      { status: 400 }
    );
  }

  const existing = await prisma.booking.findUnique({ where: { publicId: bookingId } });
  if (!existing) {
    return Response.json(
      { success: false, code: 'BOOKING_NOT_FOUND', error: 'Booking not found.' },
      { status: 404 }
    );
  }

  const nextContacted = body.contacted;
  const now = new Date();
  const displayIdentity = formatOrganiserDisplayIdentity(organiser);

  const updated = await prisma.booking.update({
    where: { id: existing.id },
    data: {
      contacted: nextContacted,
      contactedAt: nextContacted ? now : null,
      contactedBy: nextContacted ? displayIdentity : null,
      sheetSyncStatus: 'PENDING',
    },
    include: { pass: true },
  });

  // Reflect contact status change in Google Sheets customer record
  let sheetSynced = false;
  try {
    const syncRes = await syncBookingToSheets(updated.id);
    sheetSynced = syncRes.success;
  } catch (err) {
    console.warn('[Admin Bookings] Sheets sync failed after contacted update:', err);
  }

  return Response.json({
    success: true,
    sheetSynced,
    booking: {
      bookingId: updated.publicId,
      fullName: updated.fullName,
      phone: updated.phone,
      email: updated.email,
      city: updated.city || 'Ranchi',
      packageName: updated.pass.name,
      unitPrice: updated.unitPrice,
      totalAmount: updated.totalAmount,
      status: updated.status,
      contacted: updated.contacted,
      contactedAt: updated.contactedAt ? updated.contactedAt.toISOString() : null,
      contactedBy: updated.contactedBy ?? null,
      sheetSyncStatus: updated.sheetSyncStatus,
      eventDate: updated.eventDate ? updated.eventDate.toISOString() : null,
      eventType: updated.eventType ?? null,
      guestCount: updated.guestCount ?? null,
      venue: updated.venue ?? null,
      notes: updated.notes ?? null,
      createdAt: updated.createdAt.toISOString(),
    },
  });
}
