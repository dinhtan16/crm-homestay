import { readFile } from "node:fs/promises";
import { Pool } from "pg";
import { z } from "zod";
const url = z.string().url().parse(process.env.DATABASE_URL);
const pool = new Pool({ connectionString: url, connectionTimeoutMillis: 5000 });
const client = await pool.connect();
try {
  await client.query("BEGIN");
  await client.query("SELECT pg_advisory_xact_lock(3301001)");
  await client.query(
    await readFile(new URL("../migrations/001-products.sql", import.meta.url), "utf8"),
  );
  await client.query("COMMIT");
  console.log("Admin Start schema is ready. No sample products were inserted.");
} catch (error) {
  await client.query("ROLLBACK");
  throw error;
} finally {
  client.release();
  await pool.end();
}
