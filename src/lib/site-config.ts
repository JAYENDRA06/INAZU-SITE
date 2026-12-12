/** Must be the www host: inazu.app redirects here, and canonicals pointing at a redirect keep pages out of search. */
export const siteUrl = "https://www.inazu.app";

export const siteName = "INAZU";

export const siteTagline = "Your ride companion";

/** Matches the store listing name, so search results and the stores read the same. */
export const homeTitle = "INAZU: Motorcycle Ride Tracker & GPS Lap Timer";

export const defaultDescription =
  "INAZU is a free GPS ride tracker for motorcycles, bicycles, and cars on iPhone and Android. Time sprints and laps, ride with your crew, and climb leaderboards.";

export const contactEmail = "hello@inazu.app";

export const supportEmail = "support@inazu.app";

export const appStoreId = "6775971770";

export const appStoreUrl = `https://apps.apple.com/us/app/inazu/id${appStoreId}`;

export const playStoreUrl =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ??
  "https://play.google.com/store/apps/details?id=com.jayendra.inazu";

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
  "inazu android",
  "inazu play store",
  "motorcycle ride tracker android",
  "gps lap timer app",
  "bike ride tracker app india",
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
  "gps ride tracker android free",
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

type PublicRoute = {
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
  /** Set this when the page's content really changes; search engines ignore dates that do not match. */
  lastModified?: string;
};

export const publicRoutes: PublicRoute[] = [
  { path: "/", changeFrequency: "weekly", priority: 1, lastModified: "2026-12-12" },
  { path: "/faq", changeFrequency: "monthly", priority: 0.8 },
  { path: "/motorcycle-ride-tracker", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-12" },
  { path: "/car-trip-tracker", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-12" },
  { path: "/bike-ride-tracker", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-12" },
  { path: "/ride-tracking", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-12" },
  { path: "/vehicle-garage", changeFrequency: "monthly", priority: 0.8 },
  { path: "/share-rides", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-12" },
  { path: "/ride-memories", changeFrequency: "monthly", priority: 0.8 },
  { path: "/rider-profile", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-12" },
  { path: "/ride-modes", changeFrequency: "monthly", priority: 0.85 },
  { path: "/crews", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-12" },
  { path: "/gps-lap-timer", changeFrequency: "monthly", priority: 0.85, lastModified: "2026-12-12" },
  { path: "/strava-alternative-motorcycle", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-12" },
  { path: "/rever-alternative", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-12" },
  { path: "/calimoto-alternative", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-12" },
  { path: "/racechrono-alternative", changeFrequency: "monthly", priority: 0.8, lastModified: "2026-12-12" },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/delete-account", changeFrequency: "monthly", priority: 0.5 },
  { path: "/support", changeFrequency: "monthly", priority: 0.6 },
  { path: "/privacy", changeFrequency: "monthly", priority: 0.4 },
  { path: "/terms", changeFrequency: "monthly", priority: 0.4 },
];
