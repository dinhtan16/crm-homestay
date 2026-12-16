import { siteUrl, isPublicSite } from "../src/site";
import { rooms, articles } from "../src/data/content";
export default function sitemap() {
  if (!isPublicSite) return [];
  return [
    ...["", "/gioi-thieu", "/phong", "/tin-tuc"].map((path) => ({
      url: `${siteUrl}${path}`,
      changeFrequency: path === "/phong" ? "weekly" : "monthly",
      priority: path ? 0.8 : 1,
    })),
    ...rooms.map((room) => ({
      url: `${siteUrl}/phong/${room.slug}`,
      changeFrequency: "weekly",
      priority: 0.7,
    })),
    ...articles.map((article) => ({
      url: `${siteUrl}/tin-tuc/${article.slug}`,
      lastModified: article.date,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
