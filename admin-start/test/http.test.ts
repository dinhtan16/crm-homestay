import assert from "node:assert/strict";
import { test } from "node:test";
import { createServer } from "node:http";
import { once } from "node:events";
import { getDemoOverview, listDemoProducts } from "../api/src/lib/demo";
import { productSearchSchema } from "../contracts/src/index";
import { startServer } from "./support";

const appEntry = "app/.output/server/index.mjs";
const apiEntry = "api/.next/standalone/api/server.js";

test("production SSR, metadata, search, validation and 404", async (t) => {
  const api = await startServer(apiEntry, { ADMIN_DATA_SOURCE: "demo" });
  t.after(api.close);
  const app = await startServer(appEntry, { ADMIN_API_URL: api.url, ADMIN_DATA_SOURCE: "demo" });
  t.after(app.close);
  const overview = await fetch(`${app.url}/`);
  assert.equal(overview.status, 200);
  assert.equal(overview.headers.get("cache-control"), "private, no-store");
  const html = await overview.text();
  assert.match(html, /<!DOCTYPE html>/i);
  assert.match(html, /<html lang="vi"/);
  assert.match(html, /<h1[^>]*>Tổng quan/);
  assert.match(html, /noindex, nofollow/);
  assert.match(html, /Dữ liệu mẫu/);
  const products = await fetch(`${app.url}/products?q=conan`);
  assert.equal(products.status, 200);
  assert.match(await products.text(), /Thám tử lừng danh Conan/);
  assert.equal((await fetch(`${app.url}/missing-route`)).status, 404);
  const bad = await fetch(`${api.url}/api/products?page=0`);
  assert.equal(bad.status, 400);
  assert.equal((await bad.json()).error.code, "INVALID_INPUT");
  const empty = await (await fetch(`${api.url}/api/products?q=unknown`)).json();
  assert.equal(empty.total, 0);
  const preferences = await (await fetch(`${app.url}/preferences`)).text();
  assert.doesNotMatch(preferences, /Chế độ hiển thị/);
});

test("summary is flushed before deferred product response resolves", async (t) => {
  let productsResolved = false;
  const fixture = createServer(async (request, response) => {
    response.setHeader("Content-Type", "application/json");
    if (request.url?.startsWith("/api/overview")) response.end(JSON.stringify(getDemoOverview()));
    else {
      await new Promise((resolve) => setTimeout(resolve, 900));
      productsResolved = true;
      response.end(JSON.stringify(listDemoProducts(productSearchSchema.parse({ pageSize: 4 }))));
    }
  });
  fixture.listen(0, "127.0.0.1");
  await once(fixture, "listening");
  t.after(() => fixture.close());
  const address = fixture.address();
  assert.ok(address && typeof address !== "string");
  const app = await startServer(appEntry, {
    ADMIN_API_URL: `http://127.0.0.1:${address.port}`,
    ADMIN_DATA_SOURCE: "demo",
  });
  t.after(app.close);
  const response = await fetch(`${app.url}/`, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
    },
  });
  assert.ok(response.body);
  const reader = response.body.getReader();
  let html = "";
  let sawSummaryBeforeProducts = false;
  while (true) {
    const chunk = await reader.read();
    if (chunk.done) break;
    html += new TextDecoder().decode(chunk.value);
    if (html.includes("Tổng sản phẩm") && !productsResolved) sawSummaryBeforeProducts = true;
  }
  assert.equal(sawSummaryBeforeProducts, true);
  assert.match(html, /Doraemon/);
});

test("database mode denies missing gateway key and API token", async (t) => {
  const key = "test-gateway-key-with-at-least-32-characters";
  const token = "test-api-token-with-at-least-32-characters";
  const app = await startServer(appEntry, {
    ADMIN_DATA_SOURCE: "postgres",
    ADMIN_API_TOKEN: token,
    ADMIN_ACCESS_KEY: key,
  });
  t.after(app.close);
  assert.equal((await fetch(`${app.url}/products`)).status, 401);
  const api = await startServer(apiEntry, {
    ADMIN_DATA_SOURCE: "postgres",
    DATABASE_URL: "postgresql://unused:unused@127.0.0.1:1/test",
    ADMIN_API_TOKEN: token,
  });
  t.after(api.close);
  assert.equal((await fetch(`${api.url}/api/products`)).status, 401);
  const unavailable = await fetch(`${api.url}/api/products`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(unavailable.status, 503);
  assert.equal((await unavailable.json()).error.code, "SERVICE_UNAVAILABLE");
});

test("browser bundles exclude server credentials and internal API address", async () => {
  const { readdir, readFile } = await import("node:fs/promises");
  const path = "app/.output/public/assets";
  const files = (await readdir(path)).filter((file) => file.endsWith(".js"));
  assert.ok(files.length > 0);
  for (const file of files) {
    assert.doesNotMatch(
      await readFile(`${path}/${file}`, "utf8"),
      /ADMIN_API_TOKEN|ADMIN_ACCESS_KEY|localhost:3301|node:crypto/,
    );
  }
});
