import "server-only";
import { Pool } from "pg";
import {
  DATA_SOURCE,
  type ProductSearch,
  type Product,
  type Overview,
} from "@admin-start/contracts";
import { getConfig } from "./config";
import { getDemoOverview, listDemoProducts } from "./demo";

const globalDb = globalThis as typeof globalThis & { adminStartPool?: Pool };
function database() {
  const config = getConfig();
  if (config.ADMIN_DATA_SOURCE !== DATA_SOURCE.POSTGRES)
    throw new Error("Database mode is disabled.");
  return (globalDb.adminStartPool ??= new Pool({
    connectionString: config.DATABASE_URL,
    max: 5,
    connectionTimeoutMillis: 5000,
    statement_timeout: 5000,
  }));
}

export async function listProducts(search: ProductSearch) {
  if (getConfig().ADMIN_DATA_SOURCE === DATA_SOURCE.DEMO) return listDemoProducts(search);
  const db = await database().connect();
  try {
    await db.query("BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ READ ONLY");
    const values = [search.q, search.status];
    const where =
      "WHERE ($1 = '' OR strpos(lower(name || ' ' || sku), lower($1)) > 0) AND ($2 = 'all' OR status = $2)";
    const count = await db.query<{ total: number }>(
      `SELECT count(*)::int AS total FROM admin_start.products ${where}`,
      values,
    );
    const result = await db.query<Product>(
      `SELECT id::text, sku, name, category, price::float8 AS price, stock, status FROM admin_start.products ${where} ORDER BY name, id LIMIT $3 OFFSET $4`,
      [...values, search.pageSize, (search.page - 1) * search.pageSize],
    );
    await db.query("COMMIT");
    const total = count.rows[0].total;
    return {
      source: DATA_SOURCE.POSTGRES,
      items: result.rows,
      page: search.page,
      pageSize: search.pageSize,
      total,
      totalPages: Math.ceil(total / search.pageSize),
    };
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  } finally {
    db.release();
  }
}

export async function getOverview(): Promise<Overview> {
  if (getConfig().ADMIN_DATA_SOURCE === DATA_SOURCE.DEMO) return getDemoOverview();
  const result = await database().query(`
    SELECT count(*)::int AS products,
      count(*) FILTER (WHERE status = 'active')::int AS active,
      count(*) FILTER (WHERE stock < 5)::int AS "lowStock",
      coalesce(sum(price * stock), 0)::float8 AS "inventoryValue",
      coalesce((SELECT json_agg(c) FROM (SELECT category AS name, count(*)::int AS count FROM admin_start.products GROUP BY category ORDER BY category) c), '[]') AS categories
    FROM admin_start.products`);
  return { source: DATA_SOURCE.POSTGRES, ...result.rows[0] };
}
