import { siteUrl, isPublicSite } from "../src/site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      ...(isPublicSite ? { allow: "/" } : { disallow: "/" }),
    },
    ...(isPublicSite ? { sitemap: `${siteUrl}/sitemap.xml` } : {}),
  };
}
