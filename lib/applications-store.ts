import "server-only";

import { attachDatabasePool } from "@vercel/functions";
import { Pool } from "pg";

type Application = {
  id: string;
  opportunity: string;
  title: string;
  purpose: "application" | "private-preview";
  receivedAt: string;
  fingerprint: string;
  form: Record<string, string>;
  cv: Uint8Array;
};

type Receipt = Pick<Application, "title" | "purpose"> & { receivedAt: Date };
type SaveResult = "created" | "retry" | "conflict";

let pool: Pool | undefined;

function database() {
  if (pool) return pool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not configured.");

  const connectionPool = new Pool({
    connectionString,
    max: 3,
    connectionTimeoutMillis: 5_000,
    idleTimeoutMillis: 5_000,
  });
  connectionPool.on("error", () => {
    console.error("An idle application database connection closed unexpectedly.");
  });
  if (process.env.VERCEL === "1") attachDatabasePool(connectionPool);

  pool = connectionPool;
  return pool;
}

const uploadWindowSeconds = 10 * 60;
const maxUploadsPerWindow = 8;

export async function getApplicationUploadWait(ipAddress: string): Promise<number> {
  const result = await database().query<{ retry_after: number }>(
    `WITH period AS (
       SELECT statement_timestamp() AS started_at,
              date_bin(make_interval(secs => $2::int), statement_timestamp(),
                       '2000-01-01T00:00:00Z'::timestamptz)
                + make_interval(secs => $2::int) AS expires_at
     ), expired AS (
       DELETE FROM seal_recruitment.application_upload_limits
       WHERE (network, expires_at) IN (
         SELECT network, expires_at
         FROM seal_recruitment.application_upload_limits
         WHERE expires_at <= statement_timestamp()
         ORDER BY expires_at
         LIMIT 100
         FOR UPDATE SKIP LOCKED
       )
     ), accepted AS (
       INSERT INTO seal_recruitment.application_upload_limits AS quota
         (network, expires_at, attempts)
       SELECT network(CASE
                  WHEN $1::inet <<= '::ffff:0.0.0.0/96'::inet
                    THEN '0.0.0.0'::inet + ($1::inet - '::ffff:0.0.0.0'::inet)
                  WHEN family($1::inet) = 6 THEN set_masklen($1::inet, 64)
                  ELSE $1::inet
                END), expires_at, 1
       FROM period
       ON CONFLICT (network, expires_at) DO UPDATE
         SET attempts = quota.attempts + 1
         WHERE quota.attempts < $3
       RETURNING 1
     )
     SELECT CASE WHEN EXISTS (SELECT 1 FROM accepted) THEN 0
                 ELSE GREATEST(1, ceil(extract(epoch FROM (expires_at - started_at))))::int
            END AS retry_after
     FROM period`,
    [ipAddress, uploadWindowSeconds, maxUploadsPerWindow],
  );
  return result.rows[0].retry_after;
}

export async function consumeApplicationChallenge(tokenDigest: string) {
  // A shared unique key prevents concurrent redemption across function instances.
  const result = await database().query(
    `WITH expired AS (
       DELETE FROM seal_recruitment.application_challenges
       WHERE token_digest IN (
         SELECT token_digest
         FROM seal_recruitment.application_challenges
         WHERE expires_at <= statement_timestamp() AND token_digest <> $1
         ORDER BY expires_at
         LIMIT 100
         FOR UPDATE SKIP LOCKED
       )
     )
     INSERT INTO seal_recruitment.application_challenges AS challenge (token_digest, expires_at)
     VALUES ($1, statement_timestamp() + interval '10 minutes')
     ON CONFLICT (token_digest) DO UPDATE
       SET expires_at = EXCLUDED.expires_at
       WHERE challenge.expires_at <= statement_timestamp()`,
    [tokenDigest],
  );
  return result.rowCount === 1;
}

export async function saveApplication(
  application: Application,
): Promise<SaveResult> {
  const db = database();
  const { id, opportunity, title, purpose, receivedAt, fingerprint, form, cv } =
    application;
  const result = await db.query(
    `INSERT INTO seal_recruitment.applications
       (id, opportunity, title, purpose, received_at, fingerprint, form_json, cv_pdf)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     ON CONFLICT (id) DO NOTHING`,
    [
      id,
      opportunity,
      title,
      purpose,
      receivedAt,
      fingerprint,
      JSON.stringify({ ...form, consent: true }),
      Buffer.from(cv),
    ],
  );

  if (result.rowCount === 1) return "created";

  // A separate statement can see the concurrent insert that won the conflict.
  const prior = await db.query<Pick<Application, "fingerprint">>(
    "SELECT fingerprint FROM seal_recruitment.applications WHERE id = $1",
    [id],
  );
  return prior.rows[0]?.fingerprint === fingerprint ? "retry" : "conflict";
}

export async function findReceipt(id: string): Promise<Receipt | undefined> {
  const result = await database().query<Receipt>(
    `SELECT title, purpose, received_at AS "receivedAt"
     FROM seal_recruitment.applications
     WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}
