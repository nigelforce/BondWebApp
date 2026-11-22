CREATE TABLE IF NOT EXISTS access_owner_mismatches (
  payment_reference TEXT NOT NULL,
  attempted_uid TEXT NOT NULL,
  attempts INTEGER NOT NULL DEFAULT 1,
  last_attempt_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (payment_reference, attempted_uid)
);
