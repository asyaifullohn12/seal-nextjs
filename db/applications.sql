CREATE SCHEMA IF NOT EXISTS seal_recruitment;

CREATE TABLE IF NOT EXISTS seal_recruitment.applications (
  id text PRIMARY KEY,
  opportunity text NOT NULL,
  title text NOT NULL,
  purpose text NOT NULL CHECK (purpose IN ('application', 'private-preview')),
  received_at timestamptz NOT NULL,
  fingerprint text NOT NULL,
  form_json jsonb NOT NULL,
  cv_pdf bytea NOT NULL
);
