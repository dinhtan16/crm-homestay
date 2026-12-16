// Set NEXT_PUBLIC_SITE_URL to the public HTTPS domain when deploying.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3456"
).replace(/\/$/, "");
export const isPublicSite = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
