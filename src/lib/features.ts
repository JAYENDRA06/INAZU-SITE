import type { LucideIcon } from "lucide-react";
import {
  Flag,
  Gauge,
  Images,
  MapPinned,
  Share2,
  Signal,
  Trophy,
  UsersRound,
  Wrench,
} from "lucide-react";

export type LiveFeature = {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export type PlannedFeature = {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

export const liveFeatures: LiveFeature[] = [
  {
    key: "modes",
    icon: Flag,
    title: "Standard, Sprint & Circuit",
    description:
      "Free roam, race to a finish, or draw a gate and time every lap — same GPS core, three different games.",
  },
  {
    key: "crews",
    icon: UsersRound,
    title: "Crews & group rides",
    description:
      "Build a circle, post open-world / sprint / circuit rides, RSVP, then stack memories and a crew board.",
  },
  {
    key: "leaderboards",
    icon: Trophy,
    title: "Leaderboards that mean something",
    description:
      "Global and following boards by distance or top speed — plus per-group-ride boards for the mode you actually ran.",
  },
  {
    key: "gps-tracking",
    icon: Signal,
    title: "GPS that stays with you",
    description: "Live map, speed, distance, and background tracking while a ride is active.",
  },
  {
    key: "garage",
    icon: Wrench,
    title: "Garage",
    description: "Bikes and cars on your profile — pick the right machine before you start.",
  },
  {
    key: "memories",
    icon: Images,
    title: "Memories",
    description: "Photos on activities and shared crew albums after the session.",
  },
  {
    key: "sharing",
    icon: Share2,
    title: "Share the session",
    description: "Profile links, ride cards, WhatsApp, and Instagram Stories.",
  },
  {
    key: "places",
    icon: MapPinned,
    title: "Routes you can reopen",
    description: "Saved recaps with path, stats, and notes — not a throwaway ping.",
  },
  {
    key: "stats",
    icon: Gauge,
    title: "Weekly & all-time stats",
    description: "Distance, time, and the rides that actually stuck.",
  },
];

export const plannedFeatures: PlannedFeature[] = [
  {
    key: "feed",
    icon: Share2,
    title: "Follower feed",
    description: "A quieter stream of rides from people you actually follow.",
  },
];

export type RideModeId = "free" | "sprint" | "lap";

export type RideModeStory = {
  id: RideModeId;
  label: string;
  hook: string;
  body: string;
  metric: string;
};

export const rideModeStories: RideModeStory[] = [
  {
    id: "free",
    label: "Standard",
    hook: "No destination. Just the road.",
    body: "Open the map and ride. Great for touring, commuting, or that night loop when you don’t want a finish line telling you what to do.",
    metric: "Distance & top speed",
  },
  {
    id: "sprint",
    label: "Sprint",
    hook: "Pick a finish. Race the clock.",
    body: "Drop a finish pin and go. Built for street sprints, canyon blasts, and racing your friends to the same point on a real map.",
    metric: "Finish time & top speed",
  },
  {
    id: "lap",
    label: "Circuit",
    hook: "Draw a gate. Time every lap.",
    body: "Sketch a start/finish line on the map and INAZU counts crossings. Perfect for go-karts, track days, parking-lot loops, and any closed circuit you can ride again and again.",
    metric: "Lap time & consistency",
  },
];
