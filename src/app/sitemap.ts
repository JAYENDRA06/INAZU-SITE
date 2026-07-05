import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { publicRoutes } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
