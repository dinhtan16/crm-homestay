import { createServerFn } from "@tanstack/react-start";
import { overviewSchema, productListSchema, productSearchSchema } from "@admin-start/contracts";
import { readApi } from "./api";

export const getOverview = createServerFn({ method: "GET" }).handler(() =>
  readApi("/api/overview", overviewSchema),
);
export const getProducts = createServerFn({ method: "GET" })
  .validator(productSearchSchema)
  .handler(({ data }) => {
    const search = new URLSearchParams(
      Object.entries(data).map(([key, value]) => [key, String(value)]),
    );
    return readApi(`/api/products?${search}`, productListSchema);
  });
