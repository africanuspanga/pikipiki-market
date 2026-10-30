import { languageAlternates } from "@/lib/seo";
import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/data";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const latest = products.reduce((d, p) => (p.updated_at > d ? p.updated_at : d), "");
  const paths = [
    { path: "", lastModified: latest || undefined, priority: 1 },
    { path: "/bikes", lastModified: latest || undefined, priority: 0.9 },
    { path: "/spares", priority: 0.7 },
    ...products.map((p) => ({ path: `/bikes/${p.slug}`, lastModified: p.updated_at, priority: 0.8, images: p.images.slice(0, 5).map((i) => i.url) })),
  ];
  return paths.flatMap(({ path, ...entry }) => ["en", "sw"].map((lang) => ({
    ...entry,
    url: `${SITE.url}/${lang}${path}`,
    changeFrequency: "weekly" as const,
    alternates: { languages: languageAlternates(path) },
  })));
}
