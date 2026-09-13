/** Production site URL — set NEXT_PUBLIC_SITE_URL in deploy env if different. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "https://www.inazu.app";

export const siteName = "INAZU";

export const siteTagline = "Your ride companion";

export const defaultDescription =
  "INAZU is the ride companion for bike and car enthusiasts — GPS tracking, Standard / Sprint / Circuit modes, crews, group rides, leaderboards, garage, and memories.";

export const contactEmail = "hello@inazu.app";

export const supportEmail = "support@inazu.app";

export const appStoreUrl = "https://apps.apple.com/us/app/inazu/id6775971770";

/** Update when the Play Store listing is live. */
export const playStoreUrl =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ??
  "https://play.google.com/store/apps/details?id=com.jayendra.inazu";

/** Closed Android beta (Play Console testing track). */
export const androidBetaGroupUrl = "https://groups.google.com/g/inazu-testers";

export const androidBetaTestingUrl =
  "https://play.google.com/apps/testing/com.jayendra.inazu";

export const androidBetaPagePath = "/android-beta";

export const authApiUrl =
  process.env.NEXT_PUBLIC_AUTH_API_URL?.replace(/\/$/, "") ??
  "https://authservice.inazu.app";

export const rideApiUrl =
  process.env.NEXT_PUBLIC_RIDE_API_URL?.replace(/\/$/, "") ??
  "https://rideservice.inazu.app";

/** Set NO_INDEX=true on preview/staging deploys to block crawlers. */
export const allowIndexing = process.env.NO_INDEX !== "true";

export const locale = "en_US";

/** Global keywords — merged with page-specific keywords in buildPageMetadata. */
export const keywords = [
  "INAZU",
  "inazu app",
  "inazu ride tracker",
  "inazu app store",
  "inazu motorcycle",
  "inazu garage",
  "ride tracking app",
  "gps ride tracker",
  "bike ride tracker",
  "car trip tracker",
  "motorcycle ride tracker",
  "motorcycle ride tracker iphone",
  "car trip tracker iphone",
  "bike ride tracker iphone",
  "cycling tracker app",
  "ride recap app",
  "vehicle garage app",
  "bike and car tracker",
  "track rides iphone",
  "gps ride tracker iphone free",
  "background gps tracking active ride",
  "weekly ride progress",
  "garage stats tracker",
  "follow riders app",
  "your ride companion",
  "ride sharing app",
  "share motorcycle ride",
  "ride memories app",
  "rider profile app",
  "inazu sharing",
  "inazu memories",
  "inazu crews",
  "inazu sprint",
  "inazu circuit",
  "go kart tracker",
  "group ride app",
  "ride leaderboard app",
] as const;

export const publicRoutes = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/faq", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/motorcycle-ride-tracker", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/car-trip-tracker", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/bike-ride-tracker", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/ride-tracking", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/vehicle-garage", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/share-rides", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/ride-memories", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/rider-profile", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/ride-modes", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/crews", changeFrequency: "monthly" as const, priority: 0.85 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/delete-account", changeFrequency: "monthly" as const, priority: 0.5 },
  { path: "/android-beta", changeFrequency: "weekly" as const, priority: 0.85 },
  { path: "/support", changeFrequency: "monthly" as const, priority: 0.6 },
  { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.4 },
  { path: "/terms", changeFrequency: "monthly" as const, priority: 0.4 },
] as const;
