-- Additive wedding-enquiry fields on bookings.
-- All columns are nullable so existing rows and quick enquiries remain valid.

ALTER TABLE "bookings"
  ADD COLUMN "event_date"  TIMESTAMP(3),
  ADD COLUMN "event_type"  TEXT,
  ADD COLUMN "guest_count" INTEGER,
  ADD COLUMN "venue"       TEXT,
  ADD COLUMN "notes"       TEXT;
