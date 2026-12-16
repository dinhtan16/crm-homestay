import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import { Pool } from "pg";
import { startServer } from "../../test/support";

test(
  "PostgreSQL migration, authenticated API, parameterized search and SSR",
  { skip: !process.env.TEST_DATABASE_URL },
  async (t) => {
    const connectionString = process.env.TEST_DATABASE_URL!;
    assert.equal(
      new URL(connectionString).pathname,
      "/admin_start_test",
      "Use only the disposable admin_start_test database",
    );
    const pool = new Pool({ connectionString });
    t.after(() => pool.end());
    const sql = await readFile(new URL("../migrations/001-products.sql", import.meta.url), "utf8");
    await pool.query(sql);
    await pool.query(sql);
    await pool.query("TRUNCATE admin_start.products");
    await pool.query(
      "INSERT INTO admin_start.products (sku, name, category, price, stock, status) VALUES ($1,$2,$3,$4,$5,$6),($7,$8,$9,$10,$11,$12)",
      [
        "PG-001",
        "Sản phẩm kiểm tra PostgreSQL",
        "Kiểm tra",
        150000,
        3,
        "active",
        "PG-002",
        "Bản nháp kiểm tra",
        "Kiểm tra",
        25000,
        0,
        "draft",
      ],
    );
    const token = "postgres-test-api-token-at-least-32-characters";
    const key = "postgres-test-gateway-key-at-least-32-characters";
    const api = await startServer("api/.next/standalone/api/server.js", {
      ADMIN_DATA_SOURCE: "postgres",
      DATABASE_URL: connectionString,
      ADMIN_API_TOKEN: token,
    });
    t.after(api.close);
    const headers = { Authorization: `Bearer ${token}` };
    const list = await (
      await fetch(`${api.url}/api/products?status=active&q=PostgreSQL`, { headers })
    ).json();
    assert.equal(list.source, "postgres");
    assert.equal(list.total, 1);
    assert.equal(list.items[0].stock, 3);
    const injection = await (
      await fetch(`${api.url}/api/products?q=${encodeURIComponent("' OR true --")}`, { headers })
    ).json();
    assert.equal(injection.total, 0);
    const overview = await (await fetch(`${api.url}/api/overview`, { headers })).json();
    assert.equal(overview.products, 2);
    assert.equal(overview.inventoryValue, 450000);
    const app = await startServer("app/.output/server/index.mjs", {
      ADMIN_DATA_SOURCE: "postgres",
      ADMIN_API_URL: api.url,
      ADMIN_API_TOKEN: token,
      ADMIN_ACCESS_KEY: key,
    });
    t.after(app.close);
    const page = await fetch(`${app.url}/products`, { headers: { "x-admin-access-key": key } });
    assert.equal(page.status, 200);
    assert.match(await page.text(), /Sản phẩm kiểm tra PostgreSQL/);
    const mismatch = await startServer("app/.output/server/index.mjs", {
      ADMIN_DATA_SOURCE: "demo",
      ADMIN_API_URL: api.url,
      ADMIN_API_TOKEN: token,
    });
    t.after(mismatch.close);
    const mismatchPage = await (await fetch(`${mismatch.url}/products`)).text();
    assert.doesNotMatch(mismatchPage, /Sản phẩm kiểm tra PostgreSQL/);
    assert.match(mismatchPage, /Không thể tải trang/);
  },
);
