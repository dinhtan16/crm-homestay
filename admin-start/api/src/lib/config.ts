import "server-only";
import { z } from "zod";
import { dataSourceSchema, DATA_SOURCE } from "@admin-start/contracts";

export function getConfig() {
  const config = z
    .object({
      ADMIN_DATA_SOURCE: dataSourceSchema.default(DATA_SOURCE.DEMO),
      DATABASE_URL: z.preprocess(
        (value) => (value === "" ? undefined : value),
        z.string().url().optional(),
      ),
      ADMIN_API_TOKEN: z.preprocess(
        (value) => (value === "" ? undefined : value),
        z.string().min(32).optional(),
      ),
    })
    .parse(process.env);
  if (
    config.ADMIN_DATA_SOURCE === DATA_SOURCE.POSTGRES &&
    (!config.DATABASE_URL || !config.ADMIN_API_TOKEN)
  ) {
    throw new Error("PostgreSQL mode requires DATABASE_URL and ADMIN_API_TOKEN.");
  }
  return config;
}
