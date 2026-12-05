import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import { PrismaClient } from '/home/chandrabhan/Documents/Freelance/dandiya-landing/lib/generated/prisma/index.js';
import { hashCredential } from '/home/chandrabhan/Documents/Freelance/dandiya-landing/lib/organiser-credentials.ts';

const prisma = new PrismaClient({ log: ['error'] });
const PORT = 3062;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const TEST_LOGIN_ID = `qa-admin-${Date.now()}`;
const TEST_PASSWORD = 'QaPassword123!';

async function waitForServer(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // booting
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Server did not become ready');
}

async function run() {
  const admin = await prisma.organiser.create({
    data: {
      name: 'QA Admin',
      loginId: TEST_LOGIN_ID,
      credentialHash: await hashCredential(TEST_PASSWORD),
      role: 'ADMIN',
      gateId: 'GATE-01',
      active: true,
      hidden: true,
    },
  });

  const server = spawn('node', ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], {
    cwd: '/home/chandrabhan/Documents/Freelance/dandiya-landing',
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'pipe',
  });

  let browser;
  let createdBookingId = null;

  try {
    await waitForServer(`${BASE_URL}/api/organiser/session`);

    browser = await puppeteer.launch({
      executablePath: '/usr/bin/chromium',
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    const publicRoutes = [
      '/',
      '/mandaps',
      '/stages',
      '/equipment',
      '/about',
      '/contact',
      '/booking',
      '/services',
      '/pricing',
      '/faq',
      '/find-pass',
      '/terms-and-conditions',
      '/privacy-policy',
      '/refund-and-cancellation',
      '/shipping-policy',
      '/policies',
    ];
    const forbiddenRe = /raas utsav|dandiya|garba|navratri|devotion|dance night|festival|ticket protocol|pass reservation|pass cancellation|pass refund|reserve your pass|book your pass|choose your pass|pass booking|pass pricing|your passes|upwan|chanakya|16 oct|pay now|complete payment|phonepe|razorpay|stripe/i;

    for (const vp of [
      { name: 'desktop', width: 1280, height: 800 },
      { name: 'mobile', width: 390, height: 844 },
    ]) {
      await page.setViewport({ width: vp.width, height: vp.height });
      for (const route of publicRoutes) {
        const res = await page.goto(`${BASE_URL}${route}`, { waitUntil: 'networkidle2' });
        assert.ok(res.status() === 200 || res.status() === 304, `${route} returned ${res.status()} on ${vp.name}`);
        const check = await page.evaluate(() => ({
          text: document.body.innerText,
          overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2,
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        const match = check.text.match(forbiddenRe);
        assert.equal(match, null, `Found forbidden legacy/payment text "${match?.[0]}" on ${route} (${vp.name})`);
        assert.equal(
          check.overflow,
          false,
          `Horizontal overflow on ${route} (${vp.name}): ${check.scrollWidth} > ${check.clientWidth}`
        );
      }
    }

    // End-to-end Booking Form -> Receipt + QR in browser (mobile viewport)
    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/booking?pass=grand-imperial-gold`, { waitUntil: 'networkidle2' });

    // Advance Step 1 -> Step 2
    await page.waitForSelector('#stage-1-next-btn');
    await page.click('#stage-1-next-btn');
    await page.waitForSelector('#fullName');

    // Fill customer details
    await page.type('#fullName', 'Priya Verma');
    await page.type('#phone', '9876543211');
    await page.type('#email', 'priya.qa@example.com');

    // Advance Step 2 -> Step 3
    await page.click('#stage-2-submit-btn');
    await page.waitForSelector('#stage-3-submit-btn');

    // Submit booking
    await page.click('#stage-3-submit-btn');
    try {
      await page.waitForSelector('#receipt-entry-qr svg', { timeout: 15000 });
    } catch (e) {
      const debugText = await page.evaluate(() => ({
        url: window.location.href,
        text: document.getElementById('booking-desk')?.innerText?.slice(0, 1500) || document.body.innerText.slice(0, 1500),
      }));
      console.error('DEBUG AFTER SUBMIT:', debugText);
      throw e;
    }

    const receiptInfo = await page.evaluate(() => {
      const doc = document.getElementById('booking-receipt-document');
      const qrSvg = document.querySelector('#receipt-entry-qr svg');
      const idMatch = doc?.innerText.match(/RU26-REQ-\d+/);
      return {
        bookingId: idMatch ? idMatch[0] : null,
        hasName: doc?.innerText.includes('Priya Verma'),
        hasPackage: doc?.innerText.toUpperCase().includes('GRAND IMPERIAL BUFFET'),
        hasQrSvg: Boolean(qrSvg && qrSvg.getBoundingClientRect().width >= 80),
        hasWhatsapp: Boolean(document.querySelector('a[href*="api.whatsapp.com"]')),
        hasEmail: Boolean(document.querySelector('a[href^="mailto:"]')),
        hasPayBtn: Boolean(document.getElementById('receipt-pay-online-btn')),
      };
    });
    createdBookingId = receiptInfo.bookingId;
    assert.ok(createdBookingId, 'Receipt must show generated booking ID');
    assert.equal(receiptInfo.hasName, true);
    assert.equal(receiptInfo.hasPackage, true);
    assert.equal(receiptInfo.hasQrSvg, true, 'QR SVG must render at readable size');
    assert.equal(receiptInfo.hasWhatsapp, true);
    assert.equal(receiptInfo.hasEmail, true);
    assert.equal(receiptInfo.hasPayBtn, false, 'Pay button must be hidden on receipt');

    // Verify Print-to-PDF rendering produces a valid PDF buffer
    const pdfBuffer = await page.pdf({ format: 'A4', printBackground: true });
    assert.ok(pdfBuffer.length > 5000, `Receipt PDF too small (${pdfBuffer.length} bytes)`);
    assert.equal(Buffer.from(pdfBuffer).subarray(0, 4).toString('utf8'), '%PDF');

    // Admin login & Customer List verification on Desktop + Mobile
    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(`${BASE_URL}/organiser/login`, { waitUntil: 'networkidle2' });
    await page.type('input[name="loginId"], input#loginId, input[type="text"]', TEST_LOGIN_ID);
    await page.type('input[name="password"], input#password, input[type="password"]', TEST_PASSWORD);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle2' }),
      page.click('button[type="submit"]'),
    ]);

    await page.goto(`${BASE_URL}/organiser/admin`, { waitUntil: 'networkidle2' });
    await page.waitForSelector(`[data-booking-id="${createdBookingId}"]`, { timeout: 10000 });

    const beforeClick = await page.evaluate((id) => {
      const card = document.querySelector(`[data-booking-id="${id}"]`);
      return {
        contactedAttr: card?.getAttribute('data-contacted'),
        hasContactBtn: Boolean(Array.from(card?.querySelectorAll('button') || []).find((b) => b.textContent?.trim() === 'Contact')),
      };
    }, createdBookingId);
    assert.equal(beforeClick.contactedAttr, 'No');
    assert.equal(beforeClick.hasContactBtn, true);

    // Click Contact -> verify WhatsApp & Email appear, Contacted stays No
    await page.evaluate((id) => {
      const card = document.querySelector(`[data-booking-id="${id}"]`);
      const btn = Array.from(card.querySelectorAll('button')).find((b) => b.textContent?.trim() === 'Contact');
      btn.click();
    }, createdBookingId);
    await new Promise((r) => setTimeout(r, 200));

    const afterContactOpen = await page.evaluate((id) => {
      const card = document.querySelector(`[data-booking-id="${id}"]`);
      return {
        contactedAttr: card?.getAttribute('data-contacted'),
        hasWa: Boolean(card?.querySelector('a[href*="api.whatsapp.com"]')),
        hasMail: Boolean(card?.querySelector('a[href^="mailto:"]')),
      };
    }, createdBookingId);
    assert.equal(afterContactOpen.contactedAttr, 'No');
    assert.equal(afterContactOpen.hasWa, true);
    assert.equal(afterContactOpen.hasMail, true);

    // Click Mark as Contacted -> Confirm -> verify Contacted becomes Yes and Contact CTA disappears
    await page.evaluate((id) => {
      const card = document.querySelector(`[data-booking-id="${id}"]`);
      const btn = Array.from(card.querySelectorAll('button')).find((b) =>
        b.textContent?.includes('Mark as Contacted')
      );
      btn.click();
    }, createdBookingId);
    await new Promise((r) => setTimeout(r, 150));
    await page.evaluate((id) => {
      const card = document.querySelector(`[data-booking-id="${id}"]`);
      const confirmBtn = Array.from(card.querySelectorAll('button')).find((b) =>
        b.textContent?.trim() === 'Confirm'
      );
      confirmBtn.click();
    }, createdBookingId);
    await page.waitForFunction(
      (id) => document.querySelector(`[data-booking-id="${id}"]`)?.getAttribute('data-contacted') === 'Yes',
      { timeout: 10000 },
      createdBookingId
    );

    const afterMark = await page.evaluate((id) => {
      const card = document.querySelector(`[data-booking-id="${id}"]`);
      return {
        contactedAttr: card?.getAttribute('data-contacted'),
        hasContactBtn: Boolean(Array.from(card?.querySelectorAll('button') || []).find((b) => b.textContent?.trim() === 'Contact')),
      };
    }, createdBookingId);
    assert.equal(afterMark.contactedAttr, 'Yes');
    assert.equal(afterMark.hasContactBtn, false);

    // Scanner page check on mobile
    await page.setViewport({ width: 390, height: 844 });
    const scanRes = await page.goto(`${BASE_URL}/organiser/scan`, { waitUntil: 'networkidle2' });
    assert.equal(scanRes.status(), 200);

    assert.equal(pageErrors.length, 0, `Page errors occurred: ${pageErrors.join('; ')}`);

    console.log('ALL BROWSER DESKTOP + MOBILE QA CHECKS PASSED:', {
      publicRoutesChecked: publicRoutes.length,
      receiptInfo,
      adminContactedFlow: 'No -> Contact(WhatsApp+Email) -> Mark as Contacted(Yes) -> CTA hidden',
    });
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
    if (createdBookingId) {
      await prisma.booking.deleteMany({ where: { publicId: createdBookingId } });
    }
    await prisma.organiser.delete({ where: { id: admin.id } });
    await prisma.$disconnect();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
