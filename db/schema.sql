-- Database order Kinatarts (Cloudflare D1). Jalankan sekali di Cloudflare: D1 > kinatarts > Console.
-- Aman dijalankan ulang: tabel yang sudah ada tidak dihapus.
CREATE TABLE IF NOT EXISTS orders (
  id             TEXT PRIMARY KEY,          -- KNT-yyMMdd-XXXX
  created_at     TEXT NOT NULL,             -- waktu UTC, format ISO
  status         TEXT NOT NULL DEFAULT 'New', -- New, Accepted, Paid, In progress, Done, Declined
  name           TEXT NOT NULL,
  email          TEXT NOT NULL,
  contact        TEXT NOT NULL,             -- X atau Discord
  service        TEXT NOT NULL DEFAULT '',
  ticket         TEXT NOT NULL DEFAULT '',
  estimate_usd   REAL,
  character      TEXT NOT NULL,
  reference_link TEXT NOT NULL DEFAULT '',
  payment        TEXT NOT NULL DEFAULT '',  -- catatan dari tombol PayPal; cocokkan dengan PayPal
  note           TEXT NOT NULL DEFAULT '',  -- catatan pribadi pemilik
  updated_at     TEXT
);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders (created_at DESC);
