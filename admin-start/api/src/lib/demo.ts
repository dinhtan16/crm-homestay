import type { Product, ProductSearch, ProductList, Overview } from "@admin-start/contracts";
import { DATA_SOURCE } from "@admin-start/contracts";

export const demoProducts: Product[] = [
  {
    id: "demo-1",
    sku: "SACH-001",
    name: "Doraemon — Bộ truyện ngắn",
    category: "Sách & truyện",
    price: 240000,
    stock: 42,
    status: "active",
  },
  {
    id: "demo-2",
    sku: "SACH-002",
    name: "Thám tử lừng danh Conan",
    category: "Sách & truyện",
    price: 25000,
    stock: 68,
    status: "active",
  },
  {
    id: "demo-3",
    sku: "MH-001",
    name: "Mô hình thuyền gỗ Hạ Long",
    category: "Mô hình thuyền",
    price: 1250000,
    stock: 8,
    status: "active",
  },
  {
    id: "demo-4",
    sku: "ANIME-001",
    name: "Mô hình Luffy — Gear 5",
    category: "Mô hình anime",
    price: 890000,
    stock: 4,
    status: "active",
  },
  {
    id: "demo-5",
    sku: "SACH-003",
    name: "One Piece — Tập 100",
    category: "Sách & truyện",
    price: 30000,
    stock: 35,
    status: "active",
  },
  {
    id: "demo-6",
    sku: "MH-002",
    name: "Mô hình tàu buồm cổ điển",
    category: "Mô hình thuyền",
    price: 1850000,
    stock: 3,
    status: "active",
  },
  {
    id: "demo-7",
    sku: "ANIME-002",
    name: "Mô hình Naruto — Sage Mode",
    category: "Mô hình anime",
    price: 650000,
    stock: 12,
    status: "active",
  },
  {
    id: "demo-8",
    sku: "SACH-004",
    name: "Dragon Ball — Bộ sưu tập",
    category: "Sách & truyện",
    price: 560000,
    stock: 0,
    status: "draft",
  },
  {
    id: "demo-9",
    sku: "ANIME-003",
    name: "Mô hình Totoro",
    category: "Mô hình anime",
    price: 320000,
    stock: 22,
    status: "active",
  },
  {
    id: "demo-10",
    sku: "SACH-005",
    name: "Thanh gươm diệt quỷ — Tập 1",
    category: "Sách & truyện",
    price: 25000,
    stock: 19,
    status: "active",
  },
  {
    id: "demo-11",
    sku: "MH-003",
    name: "Thuyền gỗ trang trí để bàn",
    category: "Mô hình thuyền",
    price: 450000,
    stock: 0,
    status: "draft",
  },
  {
    id: "demo-12",
    sku: "ANIME-004",
    name: "Mô hình Zoro — Wano",
    category: "Mô hình anime",
    price: 720000,
    stock: 6,
    status: "active",
  },
];

export function listDemoProducts(search: ProductSearch): ProductList {
  const filtered = demoProducts.filter(
    (product) =>
      (search.status === "all" || product.status === search.status) &&
      `${product.name} ${product.sku}`
        .toLocaleLowerCase("vi")
        .includes(search.q.toLocaleLowerCase("vi")),
  );
  return {
    source: DATA_SOURCE.DEMO,
    items: filtered.slice((search.page - 1) * search.pageSize, search.page * search.pageSize),
    page: search.page,
    pageSize: search.pageSize,
    total: filtered.length,
    totalPages: Math.ceil(filtered.length / search.pageSize),
  };
}
export function getDemoOverview(): Overview {
  const categories = [...new Set(demoProducts.map((p) => p.category))];
  return {
    source: DATA_SOURCE.DEMO,
    products: demoProducts.length,
    active: demoProducts.filter((p) => p.status === "active").length,
    lowStock: demoProducts.filter((p) => p.stock < 5).length,
    inventoryValue: demoProducts.reduce((sum, p) => sum + p.price * p.stock, 0),
    categories: categories.map((name) => ({
      name,
      count: demoProducts.filter((p) => p.category === name).length,
    })),
  };
}
