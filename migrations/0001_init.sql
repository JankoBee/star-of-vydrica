-- Star of Vydrica – D1 schema (bookings, maintenance blocks, settings)

CREATE TABLE IF NOT EXISTS bookings (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',        -- pending | confirmed | completed | cancelled
  check_in TEXT NOT NULL,                        -- YYYY-MM-DD
  check_out TEXT NOT NULL,                       -- YYYY-MM-DD
  adults INTEGER NOT NULL DEFAULT 1,
  children INTEGER NOT NULL DEFAULT 0,
  infants INTEGER NOT NULL DEFAULT 0,
  source TEXT NOT NULL DEFAULT 'web',            -- web | manual
  lang TEXT,
  guest_json TEXT NOT NULL DEFAULT '{}',
  price_json TEXT NOT NULL DEFAULT '{}',
  payment_json TEXT NOT NULL DEFAULT '{"status":"unpaid","amount":0,"fee":0}',
  payment_status TEXT NOT NULL DEFAULT 'unpaid', -- unpaid | paid | refunded
  history_json TEXT NOT NULL DEFAULT '[]',
  note TEXT,
  cancel_reason TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_bookings_checkin ON bookings(check_in);
CREATE INDEX IF NOT EXISTS idx_bookings_checkout ON bookings(check_out);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON bookings(status);
CREATE INDEX IF NOT EXISTS idx_bookings_code ON bookings(code);

CREATE TABLE IF NOT EXISTS blocks (
  id TEXT PRIMARY KEY,
  from_date TEXT NOT NULL,
  to_date TEXT NOT NULL,
  note TEXT
);

-- Single-row key/value store for pricing settings (key = 'main').
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
