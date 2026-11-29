-- Add customer follow-up tracking fields for marriage planning admin panel
ALTER TABLE "bookings"
  ADD COLUMN IF NOT EXISTS "contacted" BOOLEAN NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS "contacted_at" TIMESTAMP(3),
  ADD COLUMN IF NOT EXISTS "contacted_by" TEXT;
