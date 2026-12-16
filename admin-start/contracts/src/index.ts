import { z } from "zod";

export const DATA_SOURCE = { DEMO: "demo", POSTGRES: "postgres" } as const;
export const dataSourceSchema = z.enum([DATA_SOURCE.DEMO, DATA_SOURCE.POSTGRES]);
export const PRODUCT_STATUS = { ACTIVE: "active", DRAFT: "draft" } as const;
export const productSearchSchema = z.object({
  q: z.string().trim().max(120).default(""),
  status: z.enum(["all", PRODUCT_STATUS.ACTIVE, PRODUCT_STATUS.DRAFT]).default("all"),
  page: z.coerce.number().int().min(1).max(10000).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(8),
});
export const productSchema = z.object({
  id: z.string(),
  sku: z.string(),
  name: z.string(),
  category: z.string(),
  price: z.number().nonnegative(),
  stock: z.number().int().nonnegative(),
  status: z.enum([PRODUCT_STATUS.ACTIVE, PRODUCT_STATUS.DRAFT]),
});
export const productListSchema = z.object({
  source: dataSourceSchema,
  items: z.array(productSchema),
  page: z.number().int().positive(),
  pageSize: z.number().int().positive(),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
});
export const overviewSchema = z.object({
  source: dataSourceSchema,
  products: z.number().int().nonnegative(),
  active: z.number().int().nonnegative(),
  lowStock: z.number().int().nonnegative(),
  inventoryValue: z.number().nonnegative(),
  categories: z.array(z.object({ name: z.string(), count: z.number().int().nonnegative() })),
});
export type ProductSearch = z.infer<typeof productSearchSchema>;
export type Product = z.infer<typeof productSchema>;
export type ProductList = z.infer<typeof productListSchema>;
export type Overview = z.infer<typeof overviewSchema>;
