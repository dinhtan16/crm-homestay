import { siteUrl, isPublicSite } from '../src/site';
export default function sitemap() {
  return isPublicSite ? [{ url: siteUrl, changeFrequency: 'weekly', priority: 1 }] : [];
}
