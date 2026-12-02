'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  RefreshCw,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import CustomerManagementSection, { type AdminBookingItem } from './CustomerManagementSection';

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
  const [bookings, setBookings] = useState<AdminBookingItem[]>([]);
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-body font-bold uppercase tracking-[0.14em] text-bright-gold">
            Access control
          </p>
          <h1 className="flex items-center gap-2 font-display text-2xl font-bold uppercase tracking-wide text-[#3B121D] sm:text-3xl">
            <ShieldCheck className="h-6 w-6 text-[#6B1D2F]" aria-hidden="true" />
            <span>Staff accounts</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={loadOrganisers}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-antique-gold/50 bg-card-surface px-4 py-2.5 text-sm font-body font-bold text-[#3B121D] transition-colors hover:bg-royal-maroon"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>Refresh</span>
        </button>
      </div>

      {message && (
        <div
          id="admin-message"
          data-kind={message.kind}
          className={`flex items-start gap-2 p-3 rounded-xl border text-sm font-body ${
            message.kind === 'error'
              ? 'border-[#6B1D2F]/40 bg-[#FDF3E7] text-[#6B1D2F]'
              : 'border-[#6D7F6B]/50 bg-[#E9EFE7] text-[#2E472D]'
          }`}
          role={message.kind === 'error' ? 'alert' : 'status'}
        >
          {message.kind === 'error' && <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#6B1D2F]" />}
          <span>{message.text}</span>
        </div>
      )}

      {/* Customer List (Marriage Planning Follow-up) */}
      <CustomerManagementSection
        bookings={bookings}
        onBookingUpdated={(updated) =>
          setBookings((prev) => prev.map((b) => (b.bookingId === updated.bookingId ? updated : b)))
        }
        onError={(text) => setMessage({ kind: 'error', text })}
        onSuccess={(text) => setMessage({ kind: 'success', text })}
      />

      {/* Organiser list */}
      <section id="admin-organiser-list" className="space-y-3">
        {organisers.map((organiser) => (
          <div
            key={organiser.loginId}
            data-login-id={organiser.loginId}
            className="space-y-3 rounded-2xl border border-antique-gold/40 bg-card-surface p-4 shadow-sm"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="font-body font-bold text-[#3B121D]">
                  {organiser.name}{' '}
                  <span className="font-normal text-muted-cream">({organiser.loginId})</span>
                </div>
                <div className="text-xs font-body text-muted-cream">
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
                    ? 'border border-[#6D7F6B]/50 bg-[#E9EFE7] text-[#2E472D]'
                    : 'border border-[#6B1D2F]/40 bg-[#FDF3E7] text-[#6B1D2F]'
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
                className="rounded-xl border border-antique-gold/50 bg-royal-maroon/60 px-4 py-2 text-xs font-body font-bold text-[#3B121D] transition-colors hover:bg-royal-maroon disabled:opacity-50"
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
                  className="w-28 rounded-xl border border-antique-gold/40 bg-card-surface px-3 py-2 text-xs font-body text-[#3B121D] focus:border-[#6B1D2F] focus:outline-none"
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
                  className="rounded-xl border border-antique-gold/50 bg-royal-maroon/60 px-4 py-2 text-xs font-body font-bold text-[#3B121D] transition-colors hover:bg-royal-maroon disabled:opacity-50"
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
                  className="w-36 rounded-xl border border-antique-gold/40 bg-card-surface px-3 py-2 text-xs font-body text-[#3B121D] focus:border-[#6B1D2F] focus:outline-none"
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
                  className="rounded-xl border border-antique-gold/50 bg-royal-maroon/60 px-4 py-2 text-xs font-body font-bold text-[#3B121D] transition-colors hover:bg-royal-maroon disabled:opacity-50"
                >
                  Reset credential
                </button>
              </div>
            </div>
          </div>
        ))}

        {!isLoading && organisers.length === 0 && (
          <div className="rounded-2xl border border-dashed border-antique-gold/40 bg-card-surface p-5 text-center text-sm font-body text-muted-cream">
            No organisers provisioned yet.
          </div>
        )}
      </section>

      {/* Create organiser */}
      <section className="rounded-2xl border border-antique-gold/40 bg-card-surface p-5 shadow-sm">
        <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-bold uppercase tracking-wide text-[#3B121D]">
          <UserPlus className="h-5 w-5 text-[#6B1D2F]" aria-hidden="true" />
          <span>Create organiser</span>
        </h2>

        <form id="create-organiser-form" onSubmit={handleCreate} className="grid sm:grid-cols-2 gap-4">
          <input
            type="text"
            required
            placeholder="Full name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="rounded-xl border border-antique-gold/40 bg-card-surface px-4 py-3 font-body text-[#3B121D] placeholder:text-muted-cream focus:border-[#6B1D2F] focus:outline-none"
          />
          <input
            type="text"
            required
            placeholder="Login id (e.g. gate1)"
            value={form.loginId}
            onChange={(e) => setForm((f) => ({ ...f, loginId: e.target.value }))}
            className="rounded-xl border border-antique-gold/40 bg-card-surface px-4 py-3 font-body text-[#3B121D] placeholder:text-muted-cream focus:border-[#6B1D2F] focus:outline-none"
          />
          <select
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            className="rounded-xl border border-antique-gold/40 bg-card-surface px-4 py-3 font-body text-[#3B121D] placeholder:text-muted-cream focus:border-[#6B1D2F] focus:outline-none"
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
            className="rounded-xl border border-antique-gold/40 bg-card-surface px-4 py-3 font-body text-[#3B121D] placeholder:text-muted-cream focus:border-[#6B1D2F] focus:outline-none"
          />
          <input
            type="password"
            required
            minLength={8}
            placeholder="Initial password (min 8 chars)"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            className="rounded-xl border border-antique-gold/40 bg-card-surface px-4 py-3 font-body text-[#3B121D] placeholder:text-muted-cream focus:border-[#6B1D2F] focus:outline-none sm:col-span-2"
          />
          <button
            id="create-organiser-submit"
            type="submit"
            className="sm:col-span-2 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] font-display text-lg tracking-wider uppercase border border-antique-gold/70"
          >
            <UserPlus className="w-5 h-5" />
            <span>Create organiser</span>
          </button>
        </form>
      </section>
    </div>
  );
}
