import type { LucideIcon } from "lucide-react";
import { Share2 } from "lucide-react";

export type PlannedFeature = {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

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
