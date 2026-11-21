CREATE TABLE IF NOT EXISTS buyer_access (
  code_hash TEXT PRIMARY KEY,
  payment_reference TEXT NOT NULL UNIQUE
);
