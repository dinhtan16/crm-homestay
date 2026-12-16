import { createMiddleware, createStart } from "@tanstack/react-start";
import { checkAccess } from "./server/access";

const access = createMiddleware().server(async ({ request, next }) => {
  const headers = {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex, nofollow",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "same-origin",
  };
  if (!checkAccess(request))
    return new Response("Không có quyền truy cập.", { status: 401, headers });
  const result = await next();
  for (const [key, value] of Object.entries(headers)) result.response.headers.set(key, value);
  return result;
});
export const startInstance = createStart(() => ({ defaultSsr: true, requestMiddleware: [access] }));
