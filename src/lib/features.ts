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
      "Ride anywhere, race the clock to a finish pin, or draw a gate and time every lap.",
  },
  {
    key: "crews",
    icon: UsersRound,
    title: "Crews & group rides",
    description:
      "Invite your people, post a ride in any mode, RSVP, then share photos and a leaderboard for it.",
  },
  {
    key: "leaderboards",
    icon: Trophy,
    title: "Leaderboards",
    description:
      "Global and following boards by distance, top speed, ride count, or moving time. Every group ride gets its own.",
  },
  {
    key: "gps-tracking",
    icon: Signal,
    title: "Live GPS tracking",
    description: "Live map, speed, and distance. Keeps recording when you lock your phone.",
  },
  {
    key: "garage",
    icon: Wrench,
    title: "Garage",
    description: "Add your bikes and cars, then pick one before each ride.",
  },
  {
    key: "memories",
    icon: Images,
    title: "Memories",
    description: "Add photos to your rides. Group rides get a shared album.",
  },
  {
    key: "sharing",
    icon: Share2,
    title: "Share the session",
    description: "Ride cards for Instagram Stories and WhatsApp, plus profile and ride links.",
  },
  {
    key: "places",
    icon: MapPinned,
    title: "Ride history",
    description: "Every ride saved with its route, stats, speed chart, and notes.",
  },
  {
    key: "stats",
    icon: Gauge,
    title: "Weekly & all-time stats",
    description: "Weekly charts, a monthly calendar, and your all-time bests.",
  },
];

export const plannedFeatures: PlannedFeature[] = [
  {
    key: "feed",
    icon: Share2,
    title: "Follower feed",
    description: "Rides from the people you follow, in one place.",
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
    body: "Open the map and ride. For touring, commuting, or a night loop with no finish line.",
    metric: "Distance & top speed",
  },
  {
    id: "sprint",
    label: "Sprint",
    hook: "Pick a finish. Race the clock.",
    body: "Drop a finish pin and go. The clock stops when you get there, so friends can race the same route.",
    metric: "Finish time & top speed",
  },
  {
    id: "lap",
    label: "Circuit",
    hook: "Draw a gate. Time every lap.",
    body: "Draw a start/finish line on the map and INAZU times each lap. For go-karts, track days, and any loop you run on repeat.",
    metric: "Lap times",
  },
];
