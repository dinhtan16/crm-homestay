import { overviewSchema } from "@admin-start/contracts";
import { getOverview } from "../../../lib/products";
import { handleRead } from "../../../lib/handler";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  return handleRead(request, async () => overviewSchema.parse(await getOverview()));
}
