-- Compliance schema additions: DPDP consent tracking, optional marketing consent & data rights requests
-- Apply locally:  npx wrangler d1 execute raithu-mithra-enquiries --local --file=migrations/0002_compliance.sql
-- Apply remotely: npx wrangler d1 execute raithu-mithra-enquiries --remote --file=migrations/0002_compliance.sql

ALTER TABLE enquiries ADD COLUMN consent_accepted INTEGER NOT NULL DEFAULT 1;
ALTER TABLE enquiries ADD COLUMN marketing_consent INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS deletion_requests (
  id TEXT PRIMARY KEY,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  request_type TEXT NOT NULL,
  details TEXT,
  consent_accepted INTEGER NOT NULL DEFAULT 1,
  user_agent TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE INDEX IF NOT EXISTS idx_deletion_requests_created_at ON deletion_requests(created_at DESC);
