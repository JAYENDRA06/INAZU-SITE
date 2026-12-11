/** Cut from public/videos/newest_demo.mp4: H.264, no audio track (muted autoplay on Safari), faststart. */
export const APP_TOUR_VIDEO = "/videos/app-tour.mp4";

/** Stills from the same walkthrough, 384 × 832. */
export const APP_SCREENS = {
  home: "/images/app/home.webp",
  liveRide: "/images/app/live-ride.webp",
  rideDetail: "/images/app/ride-detail.webp",
  speedChart: "/images/app/speed-chart.webp",
  stats: "/images/app/stats.webp",
  /** Cropped from an in-app Share Activity screenshot, 554 × 988. */
  shareCard: "/images/app/share-card.webp",
} as const;

export const APP_TOUR_POSTER = APP_SCREENS.home;
