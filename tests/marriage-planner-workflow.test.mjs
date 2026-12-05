import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import { PrismaClient } from '../lib/generated/prisma/index.js';
import { createEntryTokenForBooking, verifyEntryQrToken } from '../lib/entry-token.ts';
import { hashCredential } from '../lib/organiser-credentials.ts';

const prisma = new PrismaClient({ log: ['error'] });
const PORT = 3061;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const TEST_LOGIN_ID = `test-admin-${Date.now()}`;
const TEST_PASSWORD = 'TestPassword123!';

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // Server still booting
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Server did not become ready in time.');
}

async function run() {
  // 1. Unit check: QR token is generated for CONFIRMED + NOT_STARTED (payment hidden)
  const tok = createEntryTokenForBooking({
    publicId: 'RU26-TEST-0001',
    status: 'CONFIRMED',
    paymentStatus: 'NOT_STARTED',
  });
  assert.ok(tok, 'Confirmed unpaid booking must receive an entry QR token');
  const parsed = verifyEntryQrToken(tok);
  assert.equal(parsed?.publicId, 'RU26-TEST-0001');

  // Create temporary ADMIN + non-admin ENTRY_SCANNER organisers for auth checks
  const admin = await prisma.organiser.create({
    data: {
      name: 'Test Marriage Admin',
      loginId: TEST_LOGIN_ID,
      credentialHash: await hashCredential(TEST_PASSWORD),
      role: 'ADMIN',
      gateId: 'GATE-01',
      active: true,
      hidden: true,
    },
  });

  const scanner = await prisma.organiser.create({
    data: {
      name: 'Test Scanner Staff',
      loginId: `${TEST_LOGIN_ID}-scanner`,
      credentialHash: await hashCredential(TEST_PASSWORD),
      role: 'ENTRY_SCANNER',
      gateId: 'GATE-01',
      active: true,
      hidden: true,
    },
  });

  const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'pipe',
  });

  let createdBookingId = null;

  try {
    await waitForServer(`${BASE_URL}/api/organiser/session`);

    // 2. Unauthenticated admin & scanner endpoints must reject with 401
    const unauthRes = await fetch(`${BASE_URL}/api/organiser/admin/bookings`);
    assert.equal(unauthRes.status, 401);
    const unauthScanRes = await fetch(`${BASE_URL}/api/entry/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ qrToken: tok }),
    });
    assert.equal(unauthScanRes.status, 401);

    // 3. Submit marriage planning booking via POST /api/bookings (no payment)
    const bookRes = await fetch(`${BASE_URL}/api/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Aarav Sharma',
        phone: '9876543210',
        email: 'aarav.test@example.com',
        city: 'Ranchi',
        passId: 'grand-imperial-gold',
        mandapId: 'royal-rajputana-carved-mandap',
        stageId: 'majestic-royal-reception-stage',
      }),
    });
    const bookData = await bookRes.json();
    assert.equal(bookRes.status, 201, `Booking creation failed: ${JSON.stringify(bookData)}`);
    assert.equal(bookData.success, true);
    assert.equal(bookData.status, 'CONFIRMED');
    assert.equal(bookData.unitPrice, 1450);
    assert.equal(bookData.mandapId, 'royal-rajputana-classic');
    assert.match(bookData.mandapName, /Royal Rajputana Carved Mandap/);
    assert.equal(bookData.stageId, 'majestic-royal-burgundy');
    assert.match(bookData.stageName, /Majestic Royal Reception Stage/);
    assert.ok(bookData.entryToken, 'Receipt QR entryToken must be returned');
    createdBookingId = bookData.bookingId;

    // Verify invalid mandapId is rejected with 400
    const badMandapRes = await fetch(`${BASE_URL}/api/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: 'Invalid Mandap Test',
        phone: '9876543210',
        email: 'invalid@example.com',
        mandapId: 'nonexistent-mandap-id',
        stageId: 'majestic-royal-reception-stage',
      }),
    });
    assert.equal(badMandapRes.status, 400);

    // 4. Sign in as ADMIN
    const loginRes = await fetch(`${BASE_URL}/api/organiser/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: BASE_URL,
      },
      body: JSON.stringify({ loginId: TEST_LOGIN_ID, password: TEST_PASSWORD }),
    });
    assert.equal(loginRes.status, 200);
    const cookie = loginRes.headers.get('set-cookie')?.split(';')[0];
    assert.ok(cookie, 'Admin session cookie must be issued');

    // 4b. Sign in as non-admin ENTRY_SCANNER -> must get 403 on admin bookings GET & PATCH
    const scannerLoginRes = await fetch(`${BASE_URL}/api/organiser/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: BASE_URL },
      body: JSON.stringify({ loginId: `${TEST_LOGIN_ID}-scanner`, password: TEST_PASSWORD }),
    });
    assert.equal(scannerLoginRes.status, 200);
    const scannerCookie = scannerLoginRes.headers.get('set-cookie')?.split(';')[0];
    const nonAdminGet = await fetch(`${BASE_URL}/api/organiser/admin/bookings`, {
      headers: { Cookie: scannerCookie },
    });
    assert.equal(nonAdminGet.status, 403, 'Non-admin must be rejected with 403');
    const nonAdminPatch = await fetch(`${BASE_URL}/api/organiser/admin/bookings`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Origin: BASE_URL, Cookie: scannerCookie },
      body: JSON.stringify({ bookingId: createdBookingId, contacted: true }),
    });
    assert.equal(nonAdminPatch.status, 403, 'Non-admin must be rejected with 403 on PATCH');

    // 5. QR Security: invalid signature & non-existent booking must expose no customer data
    const invalidQrRes = await fetch(`${BASE_URL}/api/entry/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ qrToken: 'RAAS26.ENTRY.v1.RU26-REQ-0000.tampered' }),
    });
    const invalidQrData = await invalidQrRes.json();
    assert.equal(invalidQrData.valid, false);
    assert.equal(invalidQrData.reason, 'INVALID_QR');
    assert.equal(invalidQrData.booking, null);

    const missingQrRes = await fetch(`${BASE_URL}/api/entry/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ qrToken: tok }),
    });
    const missingQrData = await missingQrRes.json();
    assert.equal(missingQrData.valid, false);
    assert.equal(missingQrData.reason, 'BOOKING_NOT_FOUND');
    assert.equal(missingQrData.booking, null);

    // 5b. Scan valid QR via /api/entry/verify -> returns booking details, contacted stays false
    const verifyRes = await fetch(`${BASE_URL}/api/entry/verify`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: cookie,
      },
      body: JSON.stringify({ qrToken: bookData.entryToken }),
    });
    const verifyData = await verifyRes.json();
    assert.equal(verifyRes.status, 200);
    assert.equal(verifyData.valid, true);
    assert.equal(verifyData.booking.bookingId, createdBookingId);
    assert.equal(verifyData.booking.attendeeName, 'Aarav Sharma');
    assert.equal(verifyData.booking.contacted, false, 'QR scan must not auto-mark contacted');

    // 6. Entry marking endpoint must be disabled (410)
    const confirmRes = await fetch(`${BASE_URL}/api/entry/confirm`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: BASE_URL,
        Cookie: cookie,
      },
      body: JSON.stringify({ qrToken: bookData.entryToken }),
    });
    assert.equal(confirmRes.status, 410);

    // 7. Admin Customer List GET & PATCH contacted -> true
    const listRes = await fetch(`${BASE_URL}/api/organiser/admin/bookings`, {
      headers: { Cookie: cookie },
    });
    const listData = await listRes.json();
    assert.equal(listRes.status, 200);
    const found = listData.bookings.find((b) => b.bookingId === createdBookingId);
    assert.ok(found, 'Created booking must appear in Admin Customer List');
    assert.equal(found.contacted, false);

    const patchRes = await fetch(`${BASE_URL}/api/organiser/admin/bookings`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Origin: BASE_URL,
        Cookie: cookie,
      },
      body: JSON.stringify({ bookingId: createdBookingId, contacted: true }),
    });
    const patchData = await patchRes.json();
    assert.equal(patchRes.status, 200);
    assert.equal(patchData.booking.contacted, true);

    const dbCheck = await prisma.booking.findUnique({ where: { publicId: createdBookingId } });

    console.log('ALL MARRIAGE PLANNER WORKFLOW CHECKS PASSED:', {
      bookingId: createdBookingId,
      packageName: patchData.booking.packageName,
      contacted: patchData.booking.contacted,
      sheetSynced: patchData.sheetSynced,
      sheetSyncStatus: dbCheck?.sheetSyncStatus,
      sheetLastError: dbCheck?.sheetLastError,
    });
  } finally {
    server.kill('SIGTERM');
    if (createdBookingId) {
      await prisma.booking.deleteMany({ where: { publicId: createdBookingId } });
    }
    await prisma.organiser.deleteMany({ where: { id: { in: [admin.id, scanner.id] } } });
    await prisma.$disconnect();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
