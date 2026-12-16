import assert from "node:assert/strict";
import { test } from "node:test";
import { productSearchSchema, productListSchema } from "../contracts/src/index";
import { demoProducts, listDemoProducts, getDemoOverview } from "../api/src/lib/demo";

test("search defaults and URL coercion", () => {
  assert.deepEqual(productSearchSchema.parse({}), { q: "", status: "all", page: 1, pageSize: 8 });
  assert.equal(productSearchSchema.parse({ q: "  Conan  ", page: "2" }).q, "Conan");
  for (const input of [
    { page: "0" },
    { page: "1.5" },
    { page: "NaN" },
    { pageSize: "100000" },
    { status: "deleted" },
    { q: "x".repeat(121) },
  ]) {
    assert.equal(productSearchSchema.safeParse(input).success, false);
  }
});
test("filtering and pagination preserve counts and do not overlap", () => {
  const first = listDemoProducts(productSearchSchema.parse({ pageSize: 8 }));
  const second = listDemoProducts(productSearchSchema.parse({ page: 2, pageSize: 8 }));
  assert.equal(first.total, demoProducts.length);
  assert.equal(first.items.length, 8);
  assert.equal(second.items.length, 4);
  assert.equal(new Set([...first.items, ...second.items].map((p) => p.id)).size, 12);
  const filtered = listDemoProducts(productSearchSchema.parse({ q: "conan", status: "active" }));
  assert.equal(filtered.items[0].sku, "SACH-002");
  assert.equal(filtered.total, 1);
  assert.equal(listDemoProducts(productSearchSchema.parse({ q: "missing" })).items.length, 0);
  assert.equal(listDemoProducts(productSearchSchema.parse({ page: 10000 })).items.length, 0);
  assert.equal(productListSchema.safeParse(first).success, true);
});
test("overview counts and valuation match the catalog", () => {
  const data = getDemoOverview();
  assert.equal(data.source, "demo");
  assert.equal(data.products, 12);
  assert.equal(data.active, 10);
  assert.equal(data.lowStock, 4);
  assert.equal(
    data.categories.reduce((sum, c) => sum + c.count, 0),
    data.products,
  );
  assert.equal(
    data.inventoryValue,
    demoProducts.reduce((sum, p) => sum + p.price * p.stock, 0),
  );
});
