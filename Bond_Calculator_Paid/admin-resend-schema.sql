CREATE TABLE IF NOT EXISTS admin_code_resends (
  id TEXT PRIMARY KEY,
  reference TEXT NOT NULL,
  buyer_id TEXT NOT NULL,
  admin_uid TEXT NOT NULL,
  requested_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  outcome TEXT NOT NULL DEFAULT 'unknown',
  provider_id TEXT
);

CREATE INDEX IF NOT EXISTS admin_code_resends_buyer_time
ON admin_code_resends(buyer_id, requested_at);
