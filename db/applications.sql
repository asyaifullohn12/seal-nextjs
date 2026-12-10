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

CREATE TABLE IF NOT EXISTS seal_recruitment.application_upload_limits (
  network cidr NOT NULL,
  expires_at timestamptz NOT NULL,
  attempts integer NOT NULL,
  PRIMARY KEY (network, expires_at)
);

CREATE INDEX IF NOT EXISTS application_upload_limits_expires_at
  ON seal_recruitment.application_upload_limits (expires_at);

CREATE TABLE IF NOT EXISTS seal_recruitment.application_challenges (
  token_digest text PRIMARY KEY,
  expires_at timestamptz NOT NULL
);

CREATE INDEX IF NOT EXISTS application_challenges_expires_at
  ON seal_recruitment.application_challenges (expires_at);
