import type { MetadataRoute } from "next";
import { terms } from "@/data/terms";
import { siteOrigin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/terms", "/compare"].map((path) => ({ url: siteOrigin + path })),
    ...terms.map(({ slug, updatedAt }) => ({
      url: siteOrigin + "/terms/" + slug,
      lastModified: updatedAt,
    })),
  ];
}
