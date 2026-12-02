import { ShieldAlert } from 'lucide-react';

/**
 * Pass ownership / sharing disclaimer. Single source of the wording so the booking
 * flow, the find-pass page and any other surface stay identical.
 *
 * Note: this does NOT restrict who may use a valid pass (transfer by possession is
 * unchanged) — it explains that the booking is registered to the booker's name and
 * that entry taken with shared credentials is final.
 */
export default function PassOwnershipDisclaimer({ className = '' }: { className?: string }) {
  return (
    <div
      data-disclaimer="pass-ownership"
      className={`p-4 rounded-xl bg-deep-plum/80 border border-antique-gold/25 text-[11px] font-body text-warm-cream/80 leading-relaxed space-y-1.5 ${className}`}
    >
      <div className="flex items-center gap-2 font-bold text-bright-gold uppercase tracking-wider">
        <ShieldAlert className="w-3.5 h-3.5 text-bright-gold shrink-0" />
        <span>Booking details &amp; privacy</span>
      </div>
      <p>
        Your booking request is registered to the name and contact details you submit. Keep your
        Booking ID, email address and mobile number private — anyone with them can open your receipt
        and view your event details.
      </p>
      <p>
        If your plans change, contact our planning team with your Booking ID. We cannot act on a
        request made using details you shared with someone else.
      </p>
    </div>
  );
}
