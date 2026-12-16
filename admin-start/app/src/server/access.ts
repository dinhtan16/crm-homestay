import { createServerOnlyFn } from "@tanstack/react-start";
import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { dataSourceSchema, DATA_SOURCE } from "@admin-start/contracts";

export const getServerConfig = createServerOnlyFn(() => {
  const config = z
    .object({
      ADMIN_DATA_SOURCE: dataSourceSchema.default(DATA_SOURCE.DEMO),
      ADMIN_API_URL: z.string().url().default("http://localhost:3301"),
      ADMIN_API_TOKEN: z.preprocess(
        (value) => (value === "" ? undefined : value),
        z.string().min(32).optional(),
      ),
      ADMIN_ACCESS_KEY: z.preprocess(
        (value) => (value === "" ? undefined : value),
        z.string().min(32).optional(),
      ),
    })
    .parse(process.env);
  if (
    config.ADMIN_DATA_SOURCE === DATA_SOURCE.POSTGRES &&
    (!config.ADMIN_API_TOKEN || !config.ADMIN_ACCESS_KEY)
  ) {
    throw new Error("Database mode requires API and gateway credentials.");
  }
  return config;
});

export const checkAccess = createServerOnlyFn((request: Request) => {
  const config = getServerConfig();
  if (config.ADMIN_DATA_SOURCE === DATA_SOURCE.DEMO) return true;
  const actual = Buffer.from(request.headers.get("x-admin-access-key") ?? "");
  const expected = Buffer.from(config.ADMIN_ACCESS_KEY!);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
});
