import { createFileRoute } from "@tanstack/react-router";
import { productSearchSchema } from "@admin-start/contracts";
import { getProducts } from "../server/functions";
import { Products } from "../components/Products";

export const Route = createFileRoute("/products")({
  ssr: true,
  validateSearch: productSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) => getProducts({ data: deps }),
  head: () => ({ meta: [{ title: "Sản phẩm | Cộng Đồng Shop" }] }),
  component: ProductsRoute,
});
function ProductsRoute() {
  return <Products data={Route.useLoaderData()} search={Route.useSearch()} />;
}
