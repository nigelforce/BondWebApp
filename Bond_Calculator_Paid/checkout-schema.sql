CREATE TABLE IF NOT EXISTS test_checkout (
  reference TEXT PRIMARY KEY,
  buyer_id TEXT NOT NULL,
  email TEXT NOT NULL,
  paid_at TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS test_checkout_buyer ON test_checkout(buyer_id, created_at);
