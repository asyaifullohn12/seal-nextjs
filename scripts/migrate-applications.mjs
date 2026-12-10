import { readFile } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import pg from "pg";

async function importSqlite(client, file) {
  const source = new DatabaseSync(file, { readOnly: true });
  let imported = 0;
  let existing = 0;

  try {
    const rows = source.prepare(
      `SELECT id, opportunity, title, purpose, received_at, fingerprint, form_json, cv_pdf
       FROM applications`,
    );

    for (const row of rows.iterate()) {
      const insert = await client.query(
        `INSERT INTO seal_recruitment.applications
           (id, opportunity, title, purpose, received_at, fingerprint, form_json, cv_pdf)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (id) DO NOTHING`,
        [
          row.id,
          row.opportunity,
          row.title,
          row.purpose,
          row.received_at,
          row.fingerprint,
          row.form_json,
          Buffer.from(row.cv_pdf),
        ],
      );

      if (insert.rowCount === 1) {
        imported++;
        continue;
      }

      const prior = await client.query(
        `SELECT fingerprint FROM seal_recruitment.applications WHERE id = $1`,
        [row.id],
      );
      if (prior.rows[0]?.fingerprint !== row.fingerprint) {
        throw new Error("Import dibatalkan karena nomor lamaran yang sama berisi data berbeda.");
      }
      existing++;
    }
  } finally {
    source.close();
  }

  return { imported, existing };
}

const args = process.argv.slice(2);
const sqliteFile = args.length === 2 && args[0] === "--from-sqlite" ? args[1] : "";
const connectionString = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;

if (args.length && !sqliteFile) {
  console.error("Gunakan npm run db:migrate -- --from-sqlite /path/applications.sqlite");
  process.exitCode = 1;
} else if (!connectionString) {
  console.error("Isi DATABASE_URL di lingkungan atau .env.local.");
  process.exitCode = 1;
} else {
  const client = new pg.Client({ connectionString, connectionTimeoutMillis: 10_000 });
  let inTransaction = false;
  try {
    const schema = await readFile(new URL("../db/applications.sql", import.meta.url), "utf8");
    await client.connect();
    await client.query("BEGIN");
    inTransaction = true;
    await client.query(schema);
    const counts = sqliteFile ? await importSqlite(client, sqliteFile) : undefined;
    await client.query("COMMIT");
    console.log("Skema PostgreSQL siap.");
    if (counts) {
      console.log(`${counts.imported} lamaran diimpor, ${counts.existing} sudah tersimpan.`);
    }
  } catch (error) {
    if (inTransaction) {
      await client.query("ROLLBACK").catch(() => {});
    }
    console.error(error.code ? `Migrasi gagal (${error.code}).` : error.message);
    process.exitCode = 1;
  } finally {
    await client.end();
  }
}
