import { createServerOnlyFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { z } from "zod";
import { getServerConfig, checkAccess } from "./access";

export const readApi = createServerOnlyFn(
  async <T extends { source: string }>(path: string, schema: z.ZodType<T>): Promise<T> => {
    if (!checkAccess(getRequest())) throw new Error("Không có quyền truy cập.");
    const config = getServerConfig();
    const response = await fetch(new URL(path, config.ADMIN_API_URL), {
      headers: config.ADMIN_API_TOKEN ? { Authorization: `Bearer ${config.ADMIN_API_TOKEN}` } : {},
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      redirect: "error",
    });
    if (!response.ok) throw new Error("Không thể kết nối dịch vụ quản trị.");
    const data = schema.parse(await response.json());
    if (data.source !== config.ADMIN_DATA_SOURCE)
      throw new Error("Cấu hình nguồn dữ liệu không khớp.");
    return data;
  },
);
