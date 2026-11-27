CREATE TABLE IF NOT EXISTS contact_rate_limits (
  client_hash text PRIMARY KEY,
  window_start timestamptz NOT NULL,
  request_count integer NOT NULL DEFAULT 1 CHECK (request_count > 0)
);
