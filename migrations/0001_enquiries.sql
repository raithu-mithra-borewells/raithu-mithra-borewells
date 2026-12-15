-- Optional Cloudflare D1 schema for storing Raithu Mithra Borewells enquiries & DPDP consent
-- Apply locally:  npx wrangler d1 execute raithu-mithra-enquiries --local --file=migrations/0001_enquiries.sql
-- Apply remotely: npx wrangler d1 execute raithu-mithra-enquiries --remote --file=migrations/0001_enquiries.sql

CREATE TABLE IF NOT EXISTS enquiries (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  service TEXT NOT NULL,
  message TEXT,
  consent_accepted INTEGER NOT NULL DEFAULT 1,
  marketing_consent INTEGER NOT NULL DEFAULT 0,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);
