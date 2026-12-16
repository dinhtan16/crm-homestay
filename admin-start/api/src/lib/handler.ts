import "server-only";
import { timingSafeEqual } from "node:crypto";
import { getConfig } from "./config";
import { DATA_SOURCE } from "@admin-start/contracts";

export class InvalidInputError extends Error {}

export async function handleRead(request: Request, read: () => Promise<unknown>) {
  const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow" };
  try {
    const config = getConfig();
    if (config.ADMIN_DATA_SOURCE === DATA_SOURCE.POSTGRES || config.ADMIN_API_TOKEN) {
      const expected = Buffer.from(`Bearer ${config.ADMIN_API_TOKEN}`);
      const actual = Buffer.from(request.headers.get("authorization") ?? "");
      if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) {
        return Response.json(
          { error: { code: "UNAUTHORIZED", message: "Không có quyền truy cập." } },
          { status: 401, headers },
        );
      }
    }
    return Response.json(await read(), { headers });
  } catch (error) {
    if (error instanceof InvalidInputError)
      return Response.json(
        { error: { code: "INVALID_INPUT", message: "Bộ lọc không hợp lệ." } },
        { status: 400, headers },
      );
    console.error(
      "Admin Start API read failed",
      error instanceof Error ? error.name : "UnknownError",
    );
    return Response.json(
      { error: { code: "SERVICE_UNAVAILABLE", message: "Dịch vụ tạm thời không khả dụng." } },
      { status: 503, headers },
    );
  }
}
