import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { publicRoutes, siteUrl } from "@/lib/site-config";
import { APP_SCREENS, APP_TOUR_POSTER, APP_TOUR_VIDEO } from "@/lib/home-videos";

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: absoluteUrl(route.path),
    lastModified: route.lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.path === "/"
      ? {
          images: Object.values(APP_SCREENS).map((path) => `${siteUrl}${path}`),
          videos: [
            {
              title: "INAZU app tour",
              description: "A 31 second walkthrough of the INAZU ride tracker app.",
              thumbnail_loc: `${siteUrl}${APP_TOUR_POSTER}`,
              content_loc: `${siteUrl}${APP_TOUR_VIDEO}`,
              duration: 31,
            },
          ],
        }
      : {}),
  }));
}
