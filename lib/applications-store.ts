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
