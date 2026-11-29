'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  UserPlus,
  Users,
} from 'lucide-react';

interface CustomerBookingRecord {
  bookingId: string;
  fullName: string;
  phone: string;
  email: string | null;
  city: string;
  packageName: string;
  unitPrice: number;
  totalAmount: number;
  status: string;
  contacted: boolean;
  contactedAt: string | null;
  contactedBy: string | null;
  sheetSyncStatus: string | null;
  createdAt: string;
}

interface OrganiserRecord {
  loginId: string;
  name: string;
  role: 'ENTRY_SCANNER' | 'ADMIN';
  gateId: string;
  active: boolean;
  lastLoginAt: string | null;
  lockedUntil: string | null;
  createdAt: string;
}

export default function OrganiserAdminPanel() {
  const [organisers, setOrganisers] = useState<OrganiserRecord[]>([]);
  const [bookings, setBookings] = useState<CustomerBookingRecord[]>([]);
  const [openContactFor, setOpenContactFor] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState<{ kind: 'error' | 'success'; text: string } | null>(null);
  const [pendingAction, setPendingAction] = useState<string | null>(null);
  const [gateDrafts, setGateDrafts] = useState<Record<string, string>>({});
  const [passwordDrafts, setPasswordDrafts] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    name: '',
    loginId: '',
    role: 'ENTRY_SCANNER',
    gateId: 'GATE-01',
    password: '',
  });

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [orgRes, bookingsRes] = await Promise.all([
        fetch('/api/organiser/admin/organisers'),
        fetch('/api/organiser/admin/bookings'),
      ]);
      const orgData = await orgRes.json().catch(() => ({}));
      const bookingsData = await bookingsRes.json().catch(() => ({}));
      if (!orgRes.ok || !orgData.success) {
        setMessage({ kind: 'error', text: orgData.error || 'Unable to load organisers.' });
        return;
      }
      setOrganisers(orgData.organisers || []);
      if (bookingsRes.ok && bookingsData.success) {
        setBookings(bookingsData.bookings || []);
      }
      setMessage(null);
    } catch {
      setMessage({ kind: 'error', text: 'Network error while loading admin data.' });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadOrganisers = loadData;

  useEffect(() => {
    // Kick the initial load after the effect body so loading state updates do not
    // happen synchronously inside React's effect phase.
    const loadTimer = setTimeout(() => {
      void loadData();
    }, 0);

    return () => clearTimeout(loadTimer);
  }, [loadData]);

  const handleMarkContacted = async (bookingId: string) => {
    setPendingAction(`contacted:${bookingId}`);
    setMessage(null);
    try {
      const res = await fetch('/api/organiser/admin/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, contacted: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setMessage({ kind: 'error', text: data.error || 'Unable to update contacted status.' });
        return;
      }
      setBookings((prev) =>
        prev.map((b) => (b.bookingId === bookingId ? data.booking : b))
      );
      setOpenContactFor((prev) => (prev === bookingId ? null : prev));
      setMessage({
        kind: 'success',
        text: data.sheetSynced
          ? `Marked ${bookingId} as Contacted: Yes (synced to Google Sheets).`
          : `Marked ${bookingId} as Contacted: Yes in database.`,
      });
    } catch {
      setMessage({ kind: 'error', text: 'Network error while updating contacted status.' });
    } finally {
      setPendingAction(null);
    }
  };

  const runAction = async (loginId: string, payload: Record<string, unknown>, successText: string) => {
    setPendingAction(`${loginId}:${String(payload.action)}`);
    setMessage(null);
    try {
      const res = await fetch('/api/organiser/admin/organisers', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loginId, ...payload }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setMessage({ kind: 'error', text: data.error || 'Action failed.' });
        return;
      }
      setMessage({ kind: 'success', text: successText });
      await loadOrganisers();
    } catch {
      setMessage({ kind: 'error', text: 'Network error while applying the action.' });
    } finally {
      setPendingAction(null);
    }
  };

  const handleCreate = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage(null);

    try {
      const res = await fetch('/api/organiser/admin/organisers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setMessage({ kind: 'error', text: data.error || 'Unable to create organiser.' });
        return;
      }
      setMessage({ kind: 'success', text: `Created organiser "${data.organiser.loginId}".` });
      setForm({ name: '', loginId: '', role: 'ENTRY_SCANNER', gateId: 'GATE-01', password: '' });
      await loadOrganisers();
    } catch {
      setMessage({ kind: 'error', text: 'Network error while creating the organiser.' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl tracking-wider text-bright-gold uppercase flex items-center gap-2">
          <ShieldCheck className="w-7 h-7" />
          <span>Organiser admin</span>
        </h1>
        <button
          type="button"
          onClick={loadOrganisers}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-sm font-body font-bold"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {message && (
        <div
          id="admin-message"
          data-kind={message.kind}
          className={`flex items-start gap-2 p-3 rounded-xl border text-sm font-body ${
            message.kind === 'error'
              ? 'bg-vermilion/15 border-vermilion/40'
              : 'bg-emerald-900/30 border-emerald-400/40'
          }`}
        >
          {message.kind === 'error' && <AlertTriangle className="w-4 h-4 text-vermilion shrink-0 mt-0.5" />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Customer List (Marriage Planning Follow-up) */}
      <section id="admin-customer-list" className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl tracking-wider text-bright-gold uppercase flex items-center gap-2">
            <Users className="w-5 h-5" />
            <span>Customer List ({bookings.length})</span>
          </h2>
        </div>

        {bookings.length === 0 ? (
          <div className="p-5 rounded-2xl bg-royal-maroon/40 border border-antique-gold/25 text-sm font-body text-warm-cream/70">
            No marriage planning bookings recorded yet.
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((customer) => {
              const phoneDigits = customer.phone.replace(/\D/g, '');
              const waHref = `https://api.whatsapp.com/send?phone=${phoneDigits}&text=${encodeURIComponent(
                `Hello ${customer.fullName}, this is Event Point Ranchi following up on your marriage planning booking (${customer.bookingId}) for ${customer.packageName}.`
              )}`;
              const mailHref = customer.email
                ? `mailto:${customer.email}?subject=${encodeURIComponent(
                    `Event Point Ranchi — Marriage Planning Booking (${customer.bookingId})`
                  )}&body=${encodeURIComponent(
                    `Hello ${customer.fullName},\n\nThank you for your marriage planning booking (${customer.bookingId}) for ${customer.packageName}.\n\nRegards,\nEvent Point Ranchi`
                  )}`
                : null;
              const isContactOpen = openContactFor === customer.bookingId;

              return (
                <div
                  key={customer.bookingId}
                  data-booking-id={customer.bookingId}
                  data-contacted={customer.contacted ? 'Yes' : 'No'}
                  className="p-4 rounded-2xl bg-royal-maroon/60 border border-antique-gold/30 space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="font-body font-bold text-warm-cream text-base">
                        {customer.fullName}{' '}
                        <span className="text-xs font-normal text-bright-gold">
                          ({customer.bookingId})
                        </span>
                      </div>
                      <div className="text-xs font-body text-warm-cream/80 space-y-0.5">
                        <div>
                          Phone: <span className="text-warm-cream font-semibold">{customer.phone}</span>
                          {customer.email ? (
                            <>
                              {' '}· Email: <span className="text-warm-cream font-semibold">{customer.email}</span>
                            </>
                          ) : null}
                        </div>
                        <div>
                          Package: <span className="text-bright-gold font-semibold">{customer.packageName}</span> ·{' '}
                          City: {customer.city} · Created:{' '}
                          {new Date(customer.createdAt).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-body font-bold border ${
                          customer.contacted
                            ? 'bg-emerald-900/50 border-emerald-400/50 text-emerald-300'
                            : 'bg-amber-900/40 border-amber-400/50 text-amber-200'
                        }`}
                      >
                        {customer.contacted && <CheckCircle2 className="w-3.5 h-3.5" />}
                        <span>Contacted: {customer.contacted ? 'Yes' : 'No'}</span>
                      </span>

                      {!customer.contacted && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenContactFor(isContactOpen ? null : customer.bookingId)
                          }
                          className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-vermilion to-amber-glow text-warm-cream text-xs font-body font-bold uppercase tracking-wider border border-antique-gold/60 cursor-pointer"
                        >
                          Contact
                        </button>
                      )}
                    </div>
                  </div>

                  {customer.contacted && (customer.contactedBy || customer.contactedAt) && (
                    <div className="text-[11px] font-body text-emerald-300/80">
                      Contacted{customer.contactedBy ? ` by ${customer.contactedBy}` : ''}
                      {customer.contactedAt
                        ? ` on ${new Date(customer.contactedAt).toLocaleString('en-IN')}`
                        : ''}
                    </div>
                  )}

                  {!customer.contacted && isContactOpen && (
                    <div className="pt-3 border-t border-antique-gold/20 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] text-deep-plum text-xs font-body font-bold"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </a>

                        {mailHref && (
                          <a
                            href={mailHref}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs font-body font-bold"
                          >
                            <Mail className="w-4 h-4 text-bright-gold" />
                            <span>Email</span>
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        disabled={pendingAction === `contacted:${customer.bookingId}`}
                        onClick={() => handleMarkContacted(customer.bookingId)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-800/80 hover:bg-emerald-700 border border-emerald-400/50 text-emerald-100 text-xs font-body font-bold cursor-pointer disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>
                          {pendingAction === `contacted:${customer.bookingId}`
                            ? 'Saving…'
                            : 'Mark as Contacted (Yes)'}
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Organiser list */}
      <section id="admin-organiser-list" className="space-y-3">
        {organisers.map((organiser) => (
          <div
            key={organiser.loginId}
            data-login-id={organiser.loginId}
            className="p-4 rounded-2xl bg-royal-maroon/60 border border-antique-gold/30 space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-body font-bold text-warm-cream">
                  {organiser.name}{' '}
                  <span className="text-warm-cream/50 font-normal">({organiser.loginId})</span>
                </div>
                <div className="text-xs text-warm-cream/60 font-body">
                  {organiser.role} · Gate {organiser.gateId} · Last login:{' '}
                  {organiser.lastLoginAt ? new Date(organiser.lastLoginAt).toLocaleString('en-IN') : 'never'}
                  {organiser.lockedUntil && new Date(organiser.lockedUntil) > new Date()
                    ? ` · Locked until ${new Date(organiser.lockedUntil).toLocaleTimeString('en-IN')}`
                    : ''}
                </div>
              </div>
              <span
                data-active={organiser.active}
                className={`px-3 py-1 rounded-full text-xs font-body font-bold uppercase ${
                  organiser.active
                    ? 'bg-emerald-900/40 text-emerald-300 border border-emerald-400/40'
                    : 'bg-vermilion/20 text-vermilion border border-vermilion/40'
                }`}
              >
                {organiser.active ? 'Active' : 'Inactive'}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={pendingAction !== null}
                onClick={() =>
                  runAction(
                    organiser.loginId,
                    { action: organiser.active ? 'deactivate' : 'reactivate' },
                    organiser.active ? 'Organiser deactivated.' : 'Organiser reactivated.'
                  )
                }
                className="px-4 py-2 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs font-body font-bold disabled:opacity-50"
              >
                {organiser.active ? 'Deactivate' : 'Reactivate'}
              </button>

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="GATE-02"
                  value={gateDrafts[organiser.loginId] ?? ''}
                  onChange={(e) =>
                    setGateDrafts((prev) => ({ ...prev, [organiser.loginId]: e.target.value }))
                  }
                  className="w-28 px-3 py-2 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs font-body"
                />
                <button
                  type="button"
                  disabled={pendingAction !== null || !(gateDrafts[organiser.loginId] || '').trim()}
                  onClick={() =>
                    runAction(
                      organiser.loginId,
                      { action: 'set-gate', gateId: gateDrafts[organiser.loginId] },
                      'Gate updated.'
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs font-body font-bold disabled:opacity-50"
                >
                  Set gate
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="password"
                  placeholder="New password"
                  value={passwordDrafts[organiser.loginId] ?? ''}
                  onChange={(e) =>
                    setPasswordDrafts((prev) => ({ ...prev, [organiser.loginId]: e.target.value }))
                  }
                  className="w-36 px-3 py-2 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs font-body"
                />
                <button
                  type="button"
                  disabled={pendingAction !== null || (passwordDrafts[organiser.loginId] || '').length < 8}
                  onClick={() =>
                    runAction(
                      organiser.loginId,
                      { action: 'reset-credential', password: passwordDrafts[organiser.loginId] },
                      'Credential reset.'
                    )
                  }
                  className="px-4 py-2 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs font-body font-bold disabled:opacity-50"
                >
                  Reset credential
                </button>
              </div>
            </div>
          </div>
        ))}

        {!isLoading && organisers.length === 0 && (
          <div className="p-4 rounded-2xl bg-deep-plum/80 border border-antique-gold/30 text-sm font-body text-warm-cream/70">
            No organisers provisioned yet.
          </div>
        )}
      </section>

      {/* Create organiser */}
      <section className="p-5 rounded-2xl bg-royal-maroon/60 border border-antique-gold/30">
        <h2 className="font-display text-xl tracking-wider text-bright-gold uppercase flex items-center gap-2 mb-4">
          <UserPlus className="w-5 h-5" />
          <span>Create organiser</span>
        </h2>

        <form id="create-organiser-form" onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="px-4 py-3 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream font-body"
          />
          <input
            type="text"
            required
            placeholder="Login id (e.g. gate1)"
            value={form.loginId}
            onChange={(e) => setForm((f) => ({ ...f, loginId: e.target.value }))}
            className="px-4 py-3 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream font-body"
          />
          <select
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            className="px-4 py-3 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream font-body"
          >
            <option value="ENTRY_SCANNER">ENTRY_SCANNER</option>
            <option value="ADMIN">ADMIN</option>
          </select>
          <input
            type="text"
            required
            placeholder="Gate id (e.g. GATE-01)"
            value={form.gateId}
            onChange={(e) => setForm((f) => ({ ...f, gateId: e.target.value }))}
            className="px-4 py-3 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream font-body"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="Initial password (min 8 chars)"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            className="px-4 py-3 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream font-body sm:col-span-2"
          />
          <button
            id="create-organiser-submit"
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-vermilion to-amber-glow text-warm-cream font-display text-lg tracking-wider uppercase border border-antique-gold/70"
          >
            <UserPlus className="w-5 h-5" />
            <span>Create organiser</span>
          </button>
        </form>
      </section>
    </div>
  );
}
