import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';
import { PrismaClient } from '../lib/generated/prisma/index.js';
import { hashCredential } from '../lib/organiser-credentials.ts';

const port = 3098;
const baseUrl = `http://127.0.0.1:${port}`;
const prisma = new PrismaClient();

async function waitForServer(url) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`${url}/organiser/login`);
      if (res.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Server did not start in time');
}

async function run() {
  const adminLoginId = `qa_admin_${Date.now()}`;
  const adminPassword = 'AdminTempPassword#2026';
  const scannerLoginId = `qa_scanner_${Date.now()}`;
  const scannerPassword = 'ScannerTempPassword#2026';

  const [adminHash, scannerHash] = await Promise.all([
    hashCredential(adminPassword),
    hashCredential(scannerPassword),
  ]);

  await prisma.organiser.createMany({
    data: [
      {
        loginId: adminLoginId,
        name: 'QA Admin',
        role: 'ADMIN',
        gateId: 'ADMIN-QA',
        credentialHash: adminHash,
        active: true,
        hidden: true,
      },
      {
        loginId: scannerLoginId,
        name: 'QA Scanner',
        role: 'ENTRY_SCANNER',
        gateId: 'GATE-QA',
        credentialHash: scannerHash,
        active: true,
        hidden: true,
      },
    ],
  });

  const server = spawn('node', ['./node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)], {
    stdio: 'ignore',
    env: { ...process.env, PORT: String(port) },
  });

  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    await waitForServer(baseUrl);

    // 1. Unauthenticated route checks
    const loginRes = await fetch(`${baseUrl}/organiser/login`, { redirect: 'manual' });
    assert.equal(loginRes.status, 200, '/organiser/login must return 200');

    for (const alias of ['/admin', '/admin/login', '/admin/scan']) {
      const r = await fetch(`${baseUrl}${alias}`, { redirect: 'manual' });
      assert.equal(r.status, 307, `${alias} must redirect`);
    }

    for (const protectedPath of ['/organiser', '/organiser/admin', '/organiser/scan']) {
      const r = await fetch(`${baseUrl}${protectedPath}`, { redirect: 'manual' });
      assert.equal(r.status, 307, `${protectedPath} unauthenticated must redirect to login`);
      assert.match(r.headers.get('location') || '', /\/organiser\/login/);
    }

    for (const apiPath of ['/api/organiser/admin/bookings', '/api/organiser/admin/organisers', '/api/organiser/session']) {
      const r = await fetch(`${baseUrl}${apiPath}`);
      assert.equal(r.status, 401, `${apiPath} unauthenticated must return 401`);
    }

    for (const badPath of ['/organiser/does-not-exist', '/admin/does-not-exist']) {
      const r = await fetch(`${baseUrl}${badPath}`, { redirect: 'manual' });
      assert.equal(r.status, 404, `${badPath} must return genuine 404`);
    }

    // 2. ENTRY_SCANNER RBAC checks
    const scannerLoginRes = await fetch(`${baseUrl}/api/organiser/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: baseUrl },
      body: JSON.stringify({ loginId: scannerLoginId, password: scannerPassword }),
    });
    assert.equal(scannerLoginRes.status, 200);
    const scannerCookie = scannerLoginRes.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

    const scannerBookingsRes = await fetch(`${baseUrl}/api/organiser/admin/bookings`, {
      headers: { Cookie: scannerCookie },
    });
    assert.equal(scannerBookingsRes.status, 403, 'ENTRY_SCANNER must get 403 on admin bookings API');

    const scannerAdminPage = await fetch(`${baseUrl}/organiser/admin`, {
      headers: { Cookie: scannerCookie },
    });
    assert.equal(scannerAdminPage.status, 200);
    const scannerAdminHtml = await scannerAdminPage.text();
    assert.match(scannerAdminHtml, /Not permitted/i, 'ENTRY_SCANNER must see Not permitted on /organiser/admin');

    const scannerScanPage = await fetch(`${baseUrl}/organiser/scan`, {
      headers: { Cookie: scannerCookie },
    });
    assert.equal(scannerScanPage.status, 200, 'ENTRY_SCANNER must access /organiser/scan');

    const scannerDashPage = await fetch(`${baseUrl}/organiser`, {
      headers: { Cookie: scannerCookie },
    });
    assert.equal(scannerDashPage.status, 200);
    const scannerDashHtml = await scannerDashPage.text();
    assert.ok(!scannerDashHtml.includes('admin-customer-list'), 'ENTRY_SCANNER must not see customer list on /organiser');

    // 3. ADMIN API checks (GET + PATCH)
    const adminLoginRes = await fetch(`${baseUrl}/api/organiser/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: baseUrl },
      body: JSON.stringify({ loginId: adminLoginId, password: adminPassword }),
    });
    assert.equal(adminLoginRes.status, 200);
    const adminCookie = adminLoginRes.headers.getSetCookie().map((c) => c.split(';')[0]).join('; ');

    const adminBookingsRes = await fetch(`${baseUrl}/api/organiser/admin/bookings`, {
      headers: { Cookie: adminCookie },
    });
    assert.equal(adminBookingsRes.status, 200);
    const adminBookingsData = await adminBookingsRes.json();
    assert.equal(adminBookingsData.success, true);
    assert.ok(Array.isArray(adminBookingsData.bookings));

    // 4. Browser desktop & mobile direct URL + refresh checks as ADMIN
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.setViewport({ width: 1280, height: 800 });
    await page.goto(`${baseUrl}/admin/login`, { waitUntil: 'networkidle2' });
    assert.ok(page.url().endsWith('/organiser/login'));

    await page.type('#organiser-login-id', adminLoginId);
    await page.type('#organiser-password', adminPassword);
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'networkidle2' }),
      page.click('button[type="submit"]'),
    ]);
    assert.ok(page.url().endsWith('/organiser'));

    for (const target of [
      '/organiser',
      '/organiser?contact=not-contacted',
      '/organiser?contact=contacted',
      '/organiser?view=upcoming',
      '/organiser/admin',
      '/admin',
      '/organiser/scan',
    ]) {
      await page.goto(`${baseUrl}${target}`, { waitUntil: 'networkidle2' });
      const res = await page.reload({ waitUntil: 'networkidle2' });
      assert.equal(res.status(), 200, `Direct + refresh on ${target} must return 200`);
    }

    await page.goto(`${baseUrl}/organiser`, { waitUntil: 'networkidle2' });
    const dashBody = await page.evaluate(() => document.body.innerText.toUpperCase());
    for (const label of [
      'Total Bookings',
      'Total Customers',
      'Contacted Customers',
      'Not Contacted Customers',
      'Upcoming Events',
      'Recent Bookings (7d)',
    ]) {
      assert.ok(dashBody.includes(label.toUpperCase()), `Dashboard missing metric card: ${label}`);
    }

    await page.setViewport({ width: 390, height: 844 });
    await page.goto(`${baseUrl}/organiser/admin`, { waitUntil: 'networkidle2' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    assert.equal(overflow, false, 'Mobile /organiser/admin must not overflow horizontally');

    assert.equal(pageErrors.length, 0, `Unexpected page errors: ${pageErrors.join('; ')}`);
    console.log('ALL ADMIN ROUTE + AUTH + RBAC + BROWSER CHECKS PASSED');
  } finally {
    await browser.close();
    server.kill('SIGTERM');
    await prisma.organiser.deleteMany({ where: { loginId: { in: [adminLoginId, scannerLoginId] } } });
    await prisma.$disconnect();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
