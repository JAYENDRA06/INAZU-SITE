import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  CalendarRange,
  Flag,
  Images,
  Newspaper,
  Save,
  Share2,
  Signal,
  TimerReset,
  UserPlus,
  Users,
  UsersRound,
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
    key: "gps-tracking",
    icon: Signal,
    title: "GPS ride tracking",
    description: "Live stats and route on the map.",
  },
  {
    key: "save-and-stats",
    icon: Save,
    title: "Saved ride recaps",
    description: "Path, stats, chart, and notes.",
  },
  {
    key: "garage-stats",
    icon: BarChart3,
    title: "Garage",
    description: "Bikes and cars on your profile.",
  },
  {
    key: "memories",
    icon: Images,
    title: "Memories",
    description: "Photos on rides and your profile.",
  },
  {
    key: "activity-sharing",
    icon: Share2,
    title: "Activity sharing",
    description: "Cards, links, WhatsApp, Stories.",
  },
  {
    key: "profile-sharing",
    icon: Share2,
    title: "Profile sharing",
    description: "Share your profile link.",
  },
  {
    key: "period-stats",
    icon: CalendarRange,
    title: "Weekly & monthly stats",
    description: "Distance, time, and activity counts.",
  },
  {
    key: "friends",
    icon: UserPlus,
    title: "Friend requests",
    description: "Find and follow other riders.",
  },
];

export const plannedFeatures: PlannedFeature[] = [
  {
    key: "lap-sprint-recording",
    icon: TimerReset,
    title: "Lap & sprint recording",
    description: "Lap splits and sprint segments.",
  },
  {
    key: "crew-groups",
    icon: Users,
    title: "Crew groups",
    description: "Private circles for your crew.",
  },
  {
    key: "group-rides",
    icon: UsersRound,
    title: "Group rides",
    description: "Organize and ride together.",
  },
  {
    key: "go-karting",
    icon: Flag,
    title: "Go-karting recording",
    description: "Kart sessions with comparisons.",
  },
  {
    key: "feed",
    icon: Newspaper,
    title: "User feed",
    description: "Activity from people you follow.",
  },
];
