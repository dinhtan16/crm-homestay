import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "../components/Dashboard";
import { getOverview, getProducts } from "../server/functions";

export const Route = createFileRoute("/")({
  ssr: true,
  head: () => ({ meta: [{ title: "Tổng quan | Cộng Đồng Shop" }] }),
  loader: async () => {
    const overview = await getOverview();
    const products = getProducts({ data: { q: "", status: "all", page: 1, pageSize: 4 } }).catch(
      () => null,
    );
    return { overview, products };
  },
  component: DashboardRoute,
});
function DashboardRoute() {
  return <Dashboard {...Route.useLoaderData()} />;
}
