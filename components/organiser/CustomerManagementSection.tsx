'use client';

import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  Mail,
  MessageCircle,
  Search,
  Users,
  X,
} from 'lucide-react';

export interface AdminBookingItem {
  bookingId: string;
  fullName: string;
  phone: string;
  email: string | null;
  city: string;
  eventDate: string | null;
  eventType: string | null;
  guestCount: number | null;
  venue: string | null;
  notes: string | null;
  packageName: string;
  mandapId?: string | null;
  mandapName?: string | null;
  stageId?: string | null;
  stageName?: string | null;
  unitPrice: number;
  totalAmount: number;
  status: string;
  contacted: boolean;
  contactedAt: string | null;
  contactedBy: string | null;
  sheetSyncStatus: string | null;
  createdAt: string;
}

interface CustomerManagementSectionProps {
  bookings: AdminBookingItem[];
  onBookingUpdated: (updated: AdminBookingItem) => void;
  onError: (msg: string) => void;
  onSuccess: (msg: string) => void;
  initialContactFilter?: 'all' | 'contacted' | 'not-contacted';
  initialViewMode?: 'customers' | 'bookings' | 'upcoming';
}

const PAGE_SIZE = 10;

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function CustomerManagementSection({
  bookings,
  onBookingUpdated,
  onError,
  onSuccess,
  initialContactFilter = 'all',
  initialViewMode = 'customers',
}: CustomerManagementSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [contactFilter, setContactFilter] = useState<'all' | 'contacted' | 'not-contacted'>(
    initialContactFilter
  );
  const [dateFilter, setDateFilter] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');
  const [page, setPage] = useState(1);

  const [openContactFor, setOpenContactFor] = useState<string | null>(null);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [selectedBooking, setSelectedBooking] = useState<AdminBookingItem | null>(null);

  // Reset filters when the incoming URL-driven props change. This uses the
  // documented render-time adjustment pattern rather than an effect, so there is
  // no setState-in-effect cascade.
  const [prevFilterProp, setPrevFilterProp] = useState(initialContactFilter);
  if (prevFilterProp !== initialContactFilter) {
    setPrevFilterProp(initialContactFilter);
    setContactFilter(initialContactFilter);
    setPage(1);
  }

  const [prevViewProp, setPrevViewProp] = useState(initialViewMode);
  if (prevViewProp !== initialViewMode) {
    setPrevViewProp(initialViewMode);
    setPage(1);
  }

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = bookings.filter((b) => {
      if (initialViewMode === 'upcoming' && b.status !== 'CONFIRMED') return false;
      if (contactFilter === 'contacted' && !b.contacted) return false;
      if (contactFilter === 'not-contacted' && b.contacted) return false;
      if (dateFilter) {
        const createdDay = new Date(b.createdAt).toISOString().slice(0, 10);
        if (createdDay !== dateFilter) return false;
      }
      if (q) {
        const matchesName = b.fullName.toLowerCase().includes(q);
        const matchesPhone = b.phone.toLowerCase().includes(q);
        const matchesId = b.bookingId.toLowerCase().includes(q);
        const matchesPkg = b.packageName.toLowerCase().includes(q);
        if (!matchesName && !matchesPhone && !matchesId && !matchesPkg) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      const diff = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      return sortBy === 'newest' ? -diff : diff;
    });
  }, [bookings, searchQuery, contactFilter, dateFilter, sortBy, initialViewMode]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleConfirmMarkContacted = async (bookingId: string) => {
    setPendingId(bookingId);
    try {
      const res = await fetch('/api/organiser/admin/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId, contacted: true }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        onError(data.error || 'Unable to update contacted status.');
        return;
      }
      onBookingUpdated(data.booking);
      setConfirmingId(null);
      setOpenContactFor(null);
      if (selectedBooking?.bookingId === bookingId) {
        setSelectedBooking(data.booking);
      }
      onSuccess(`Marked ${bookingId} as contacted.`);
    } catch {
      onError('Network error while updating contacted status.');
    } finally {
      setPendingId(null);
    }
  };

  const buildLinks = (customer: AdminBookingItem) => {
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
    return { waHref, mailHref };
  };

  const sectionHeading =
    initialViewMode === 'upcoming'
      ? 'Upcoming Confirmed Events'
      : initialViewMode === 'bookings'
        ? 'All Bookings'
        : 'Customer List';

  return (
    <section id="admin-customer-list" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-2xl sm:text-3xl tracking-wide text-[#3B121D] uppercase flex items-center gap-2 font-bold">
          <Users className="w-5 h-5 text-[#6B1D2F]" />
          <span>
            {sectionHeading} ({filtered.length})
          </span>
        </h2>
      </div>

      {/* Search, Filters & Sort Controls */}
      <div className="p-4 rounded-2xl bg-card-surface border border-antique-gold/40 shadow-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-muted-cream absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, phone, booking ID…"
            aria-label="Search customers by name, phone or booking ID"
            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs sm:text-sm font-body focus:outline-none focus:border-[#6B1D2F]"
          />
        </div>

        <select
          value={contactFilter}
          onChange={(e) => {
            setContactFilter(e.target.value as 'all' | 'contacted' | 'not-contacted');
            setPage(1);
          }}
          aria-label="Filter by contact status"
          className="px-3 py-2.5 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs sm:text-sm font-body focus:outline-none focus:border-[#6B1D2F]"
        >
          <option value="all">All Contact Statuses</option>
          <option value="not-contacted">Not Contacted Only</option>
          <option value="contacted">Contacted Only</option>
        </select>

        <input
          type="date"
          value={dateFilter}
          onChange={(e) => {
            setDateFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by booking date"
          className="px-3 py-2.5 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs sm:text-sm font-body focus:outline-none focus:border-[#6B1D2F]"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest')}
          aria-label="Sort bookings"
          className="px-3 py-2.5 rounded-xl bg-deep-plum border border-antique-gold/40 text-warm-cream text-xs sm:text-sm font-body focus:outline-none focus:border-[#6B1D2F]"
        >
          <option value="newest">Sort: Newest Booking</option>
          <option value="oldest">Sort: Oldest / Earliest</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="p-6 rounded-2xl bg-card-surface border border-antique-gold/30 text-sm font-body text-muted-cream text-center">
          No customer bookings match the selected filters.
        </div>
      ) : (
        <>
          {/* Desktop Responsive Table */}
          <div className="hidden overflow-x-auto rounded-2xl border border-antique-gold/40 bg-card-surface shadow-sm xl:block">
            <table className="w-full min-w-[860px] border-collapse text-left text-xs font-body">
              <thead>
                <tr className="bg-royal-maroon/80 border-b border-antique-gold/35 text-[#3B121D] uppercase tracking-wider text-[11px] font-bold">
                  <th className="py-3.5 px-3">Booking</th>
                  <th className="py-3.5 px-3">Customer</th>
                  <th className="py-3.5 px-3">Event</th>
                  <th className="py-3.5 px-3">Package</th>
                  <th className="py-3.5 px-3">Status</th>
                  <th className="py-3.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-antique-gold/20">
                {paginated.map((customer) => {
                  const { waHref, mailHref } = buildLinks(customer);
                  const isContactOpen = openContactFor === customer.bookingId;
                  const isConfirming = confirmingId === customer.bookingId;

                  return (
                    <tr
                      key={customer.bookingId}
                      data-booking-id={customer.bookingId}
                      data-contacted={customer.contacted ? 'Yes' : 'No'}
                      className="hover:bg-royal-maroon/30 transition-colors align-top"
                    >
                      {/* Booking — id over created date */}
                      <td className="py-3 px-3 whitespace-nowrap">
                        <div className="font-mono font-bold text-[#6B1D2F]">{customer.bookingId}</div>
                        <div className="mt-0.5 text-[10px] text-muted-cream">
                          {formatDate(customer.createdAt)}
                        </div>
                      </td>

                      {/* Customer — name, phone, email stacked */}
                      <td className="py-3 px-3">
                        <div className="font-semibold text-warm-cream">{customer.fullName}</div>
                        <div className="whitespace-nowrap text-[11px] text-muted-cream">{customer.phone}</div>
                        {customer.email && (
                          <div className="max-w-[190px] truncate text-[11px] text-muted-cream">
                            {customer.email}
                          </div>
                        )}
                      </td>

                      {/* Event — type · date, guests, venue */}
                      <td className="py-3 px-3">
                        <div className="font-medium text-warm-cream">
                          {customer.eventType || '—'}
                          {customer.eventDate ? ` · ${formatDate(customer.eventDate)}` : ''}
                        </div>
                        <div className="text-[11px] text-muted-cream">
                          {customer.guestCount ? `${customer.guestCount.toLocaleString('en-IN')} guests` : 'Guests TBC'}
                        </div>
                        {customer.venue && (
                          <div className="max-w-[170px] truncate text-[11px] text-muted-cream">
                            {customer.venue}
                          </div>
                        )}
                      </td>

                      {/* Package */}
                      <td className="py-3 px-3">
                        <div className="max-w-[170px] font-medium leading-snug text-warm-cream">
                          {customer.packageName}
                        </div>
                      </td>
                      <td className="py-3 px-3 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                            customer.contacted
                              ? 'bg-[#E9EFE7] border-[#6D7F6B]/50 text-[#2E472D]'
                              : 'bg-[#FDF3E7] border-[#C6A76D] text-[#6B1D2F]'
                          }`}
                        >
                          {customer.contacted && <CheckCircle2 className="w-3 h-3" />}
                          <span>Contacted: {customer.contacted ? 'Yes' : 'No'}</span>
                        </span>
                        {customer.contacted && customer.contactedBy && (
                          <div className="text-[10px] text-muted-cream mt-1">
                            By {customer.contactedBy}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-3 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedBooking(customer)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-royal-maroon hover:bg-royal-maroon/80 border border-antique-gold/50 text-warm-cream text-[11px] font-bold cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View</span>
                          </button>

                          {!customer.contacted && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenContactFor(isContactOpen ? null : customer.bookingId);
                                setConfirmingId(null);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#6B1D2F] hover:bg-[#521322] text-[#FAF6F0] text-[11px] font-bold uppercase tracking-wider border border-antique-gold/60 cursor-pointer"
                            >
                              Contact
                            </button>
                          )}
                        </div>

                        {!customer.contacted && isContactOpen && (
                          <div className="mt-2 p-2.5 rounded-xl bg-deep-plum border border-antique-gold/40 flex flex-col gap-2 text-left">
                            <div className="flex flex-wrap gap-1.5">
                              <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#25D366] text-[#111] text-[11px] font-bold"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                                <span>WhatsApp</span>
                              </a>
                              {mailHref && (
                                <a
                                  href={mailHref}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-card-surface border border-antique-gold/50 text-warm-cream text-[11px] font-bold"
                                >
                                  <Mail className="w-3.5 h-3.5 text-[#6B1D2F]" />
                                  <span>Email</span>
                                </a>
                              )}
                            </div>

                            {!isConfirming ? (
                              <button
                                type="button"
                                onClick={() => setConfirmingId(customer.bookingId)}
                                className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#2E472D] hover:bg-[#233822] text-[#FAF6F0] text-[11px] font-bold cursor-pointer"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Mark as Contacted</span>
                              </button>
                            ) : (
                              <div className="flex items-center gap-1.5 pt-1 border-t border-antique-gold/25">
                                <button
                                  type="button"
                                  disabled={pendingId === customer.bookingId}
                                  onClick={() => handleConfirmMarkContacted(customer.bookingId)}
                                  className="flex-1 px-2 py-1.5 rounded-lg bg-[#6B1D2F] text-[#FAF6F0] text-[11px] font-bold cursor-pointer disabled:opacity-50"
                                >
                                  {pendingId === customer.bookingId ? 'Saving…' : 'Confirm'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmingId(null)}
                                  className="px-2 py-1.5 rounded-lg bg-royal-maroon text-warm-cream text-[11px] font-bold cursor-pointer"
                                >
                                  Cancel
                                </button>
                              </div>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="space-y-3 xl:hidden">
            {paginated.map((customer) => {
              const { waHref, mailHref } = buildLinks(customer);
              const isContactOpen = openContactFor === customer.bookingId;
              const isConfirming = confirmingId === customer.bookingId;

              return (
                <div
                  key={customer.bookingId}
                  data-booking-id-mobile={customer.bookingId}
                  data-contacted={customer.contacted ? 'Yes' : 'No'}
                  className="p-4 rounded-2xl bg-card-surface border border-antique-gold/40 shadow-sm space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-body font-bold text-warm-cream text-base">
                        {customer.fullName}
                      </div>
                      <div className="text-xs font-mono font-bold text-[#6B1D2F]">
                        {customer.bookingId}
                      </div>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                        customer.contacted
                          ? 'bg-[#E9EFE7] border-[#6D7F6B]/50 text-[#2E472D]'
                          : 'bg-[#FDF3E7] border-[#C6A76D] text-[#6B1D2F]'
                      }`}
                    >
                      {customer.contacted && <CheckCircle2 className="w-3 h-3" />}
                      <span>Contacted: {customer.contacted ? 'Yes' : 'No'}</span>
                    </span>
                  </div>

                  <div className="text-xs font-body text-muted-cream space-y-1">
                    <div>Phone: <strong className="text-warm-cream">{customer.phone}</strong></div>
                    {customer.email && <div>Email: <strong className="text-warm-cream">{customer.email}</strong></div>}
                    <div>Package: <strong className="text-warm-cream">{customer.packageName}</strong></div>
                    <div>
                      Event: <strong className="text-warm-cream">{customer.eventType || '—'}</strong>
                      {customer.eventDate ? ` · ${formatDate(customer.eventDate)}` : ''}
                      {customer.guestCount ? ` · ${customer.guestCount} guests` : ''}
                    </div>
                    {customer.venue && <div>Venue: <strong className="text-warm-cream">{customer.venue}</strong></div>}
                  </div>

                  {customer.contacted && (customer.contactedBy || customer.contactedAt) && (
                    <div className="text-[11px] font-body text-[#2E472D]">
                      Contacted{customer.contactedBy ? ` by ${customer.contactedBy}` : ''}
                      {customer.contactedAt ? ` on ${formatDateTime(customer.contactedAt)}` : ''}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-antique-gold/25">
                    <button
                      type="button"
                      onClick={() => setSelectedBooking(customer)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-royal-maroon border border-antique-gold/50 text-warm-cream text-xs font-bold"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>View Details</span>
                    </button>

                    {!customer.contacted && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenContactFor(isContactOpen ? null : customer.bookingId);
                          setConfirmingId(null);
                        }}
                        className="px-3.5 py-2 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] text-xs font-bold uppercase tracking-wider"
                      >
                        Contact
                      </button>
                    )}
                  </div>

                  {!customer.contacted && isContactOpen && (
                    <div className="pt-2 border-t border-antique-gold/25 flex flex-col gap-2">
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] text-[#111] text-xs font-bold"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </a>
                        {mailHref && (
                          <a
                            href={mailHref}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-deep-plum border border-antique-gold/50 text-warm-cream text-xs font-bold"
                          >
                            <Mail className="w-4 h-4 text-[#6B1D2F]" />
                            <span>Email</span>
                          </a>
                        )}
                      </div>

                      {!isConfirming ? (
                        <button
                          type="button"
                          onClick={() => setConfirmingId(customer.bookingId)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#2E472D] text-[#FAF6F0] text-xs font-bold"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Mark as Contacted</span>
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={pendingId === customer.bookingId}
                            onClick={() => handleConfirmMarkContacted(customer.bookingId)}
                            className="flex-1 px-3 py-2 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] text-xs font-bold disabled:opacity-50"
                          >
                            {pendingId === customer.bookingId ? 'Saving…' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingId(null)}
                            className="px-3 py-2 rounded-xl bg-royal-maroon text-warm-cream text-xs font-bold"
                          >
                            Cancel
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-2 text-xs font-body text-muted-cream">
              <span>
                Page {safePage} of {totalPages} ({filtered.length} records)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-card-surface border border-antique-gold/40 text-warm-cream disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-card-surface border border-antique-gold/40 text-warm-cream disabled:opacity-40 cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Customer & Booking Details Modal */}
      {selectedBooking && (
        <div
          className="fixed inset-0 z-50 bg-[#240B14]/70 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Customer Booking Details"
        >
          <div className="w-full max-w-lg rounded-2xl bg-card-surface border border-antique-gold/60 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-antique-gold/30 pb-3">
              <div>
                <div className="text-[11px] uppercase tracking-widest text-bright-gold font-body font-bold">
                  Customer Booking Details
                </div>
                <h3 className="font-display text-2xl text-[#3B121D] font-bold">
                  {selectedBooking.fullName}
                </h3>
                <div className="font-mono text-xs text-[#6B1D2F] font-bold">
                  {selectedBooking.bookingId}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="p-2 rounded-lg bg-royal-maroon text-warm-cream hover:bg-royal-maroon/80 cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <dl className="grid grid-cols-2 gap-3 text-xs font-body">
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Phone</dt>
                <dd className="font-bold text-warm-cream">{selectedBooking.phone}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Email</dt>
                <dd className="font-bold text-warm-cream break-all">{selectedBooking.email || '—'}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">City</dt>
                <dd className="font-semibold text-warm-cream">{selectedBooking.city}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Event Type</dt>
                <dd className="font-semibold text-warm-cream">{selectedBooking.eventType || '—'}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Event Date</dt>
                <dd className="font-semibold text-warm-cream">
                  {selectedBooking.eventDate ? formatDate(selectedBooking.eventDate) : 'To be confirmed'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Expected Guests</dt>
                <dd className="font-semibold text-warm-cream">
                  {selectedBooking.guestCount ? selectedBooking.guestCount.toLocaleString('en-IN') : '—'}
                </dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Venue</dt>
                <dd className="font-semibold text-warm-cream">{selectedBooking.venue || '—'}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Selected Mandap</dt>
                <dd className="font-bold text-[#6B1D2F]">{selectedBooking.mandapName || '—'}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Selected Stage</dt>
                <dd className="font-bold text-[#6B1D2F]">{selectedBooking.stageName || '—'}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Package</dt>
                <dd className="font-bold text-warm-cream">{selectedBooking.packageName}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Rate (Per Plate)</dt>
                <dd className="font-bold text-warm-cream">₹{selectedBooking.totalAmount.toLocaleString('en-IN')}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Booking Date</dt>
                <dd className="font-semibold text-warm-cream">{formatDateTime(selectedBooking.createdAt)}</dd>
              </div>
              <div>
                <dt className="text-muted-cream uppercase text-[10px]">Booking &amp; Sheets Status</dt>
                <dd className="font-semibold text-warm-cream">
                  {selectedBooking.status} · {selectedBooking.sheetSyncStatus || 'PENDING'}
                </dd>
              </div>
            </dl>

            {selectedBooking.notes && (
              <div className="p-3 rounded-xl bg-deep-plum border border-antique-gold/30 text-xs font-body space-y-1">
                <div className="text-[10px] uppercase tracking-wider text-muted-cream">Customer notes</div>
                <p className="leading-relaxed text-warm-cream whitespace-pre-wrap">{selectedBooking.notes}</p>
              </div>
            )}

            <div className="p-3 rounded-xl bg-deep-plum border border-antique-gold/30 text-xs font-body space-y-1">
              <div className="font-bold text-[#3B121D]">
                Contact Status: {selectedBooking.contacted ? 'Contacted (Yes)' : 'Not Contacted (No)'}
              </div>
              {selectedBooking.contacted && (
                <div className="text-muted-cream">
                  {selectedBooking.contactedBy ? `By ${selectedBooking.contactedBy}` : 'Recorded'}
                  {selectedBooking.contactedAt ? ` on ${formatDateTime(selectedBooking.contactedAt)}` : ''}
                </div>
              )}
            </div>

            {(() => {
              const { waHref, mailHref } = buildLinks(selectedBooking);
              return (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-antique-gold/25">
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#25D366] text-[#111] text-xs font-bold"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                    {mailHref && (
                      <a
                        href={mailHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-royal-maroon border border-antique-gold/50 text-warm-cream text-xs font-bold"
                      >
                        <Mail className="w-4 h-4 text-[#6B1D2F]" />
                        <span>Email</span>
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedBooking(null)}
                    className="px-4 py-2 rounded-xl bg-[#6B1D2F] text-[#FAF6F0] text-xs font-bold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </section>
  );
}
