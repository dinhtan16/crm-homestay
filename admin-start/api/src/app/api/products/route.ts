import { productSearchSchema, productListSchema } from "@admin-start/contracts";
import { listProducts } from "../../../lib/products";
import { handleRead, InvalidInputError } from "../../../lib/handler";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  return handleRead(request, async () => {
    const parsed = productSearchSchema.safeParse(
      Object.fromEntries(new URL(request.url).searchParams),
    );
    if (!parsed.success) throw new InvalidInputError();
    return productListSchema.parse(await listProducts(parsed.data));
  });
}
