export type LandingPageSection = {
  title: string;
  body: string;
  bullets?: string[];
};

export type LandingPage = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string;
  sections: LandingPageSection[];
  relatedSlugs: string[];
};

export const landingPages: Record<string, LandingPage> = {
  "motorcycle-ride-tracker": {
    slug: "motorcycle-ride-tracker",
    eyebrow: "For riders",
    title: "Motorcycle Ride Tracker for iPhone & Android",
    description:
      "Free motorcycle ride tracker for iPhone and Android. Live GPS route, speed, and distance, sprint and lap timing, ride recaps, and a garage for your bikes.",
    keywords: [
      "motorcycle ride tracker",
      "motorcycle ride tracker iphone",
      "motorcycle ride tracker android",
      "track motorcycle rides",
      "inazu motorcycle",
      "gps motorcycle tracker",
      "motorcycle trip logger",
      "motorbike ride tracker app",
    ],
    intro:
      "INAZU records every motorcycle ride with GPS: where you went, how fast, and for how long. Save the ride, look back at the route later, and keep all your bikes in one garage.",
    sections: [
      {
        title: "Live tracking on the road",
        body: "Open the Ride tab, pick your bike, and go. The map draws your route as you ride, with live distance, speed, and time. Lock your phone and it keeps recording.",
        bullets: [
          "GPS route on the map while you ride",
          "Live distance, speed, and elapsed time",
          "Pause, resume, finish, and save with notes",
          "One-tap emergency contacts while riding",
        ],
      },
      {
        title: "Every ride saved",
        body: "Each saved ride keeps your full route, stats, a speed chart, and your notes. Want to race? Use Sprint for point-to-point runs, Circuit for laps, or post a group ride for your crew.",
      },
      {
        title: "Your garage, your bikes",
        body: "Add each motorcycle to your garage and pick one before you ride. Every ride is saved against the bike you used.",
      },
    ],
    relatedSlugs: ["bike-ride-tracker", "ride-tracking", "vehicle-garage"],
  },
  "car-trip-tracker": {
    slug: "car-trip-tracker",
    eyebrow: "For drivers",
    title: "Car Trip Tracker for iPhone & Android",
    description:
      "Free car trip tracker for iPhone and Android. Log drives with GPS, see your route and top speed, time laps on track days, and keep your cars in a garage.",
    keywords: [
      "car trip tracker",
      "car trip tracker iphone",
      "car trip tracker android",
      "drive tracker app",
      "inazu car tracker",
      "gps car trip logger",
      "road trip tracker app",
      "vehicle trip recorder iphone",
    ],
    intro:
      "Log a scenic drive, a daily commute, or a weekend run. INAZU records the route with GPS, saves a recap, and keeps your cars next to your bikes in one garage.",
    sections: [
      {
        title: "Track every drive with GPS",
        body: "Pick a car from your garage and start a session from the Ride tab. INAZU records your route and shows live distance, speed, and duration on the map.",
        bullets: [
          "Full route visible during the session",
          "Keeps recording with the screen off",
          "Save with a title and notes when you finish",
          "Weekly distance and progress stats",
        ],
      },
      {
        title: "Trip history you can review",
        body: "Saved drives keep the route, top speed, distance, moving time, and a speed chart. Edit or delete them any time.",
      },
      {
        title: "One profile for bikes and cars",
        body: "Keep cars and bikes in the same garage and track whichever one you take out today.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "ride-tracking", "vehicle-garage"],
  },
  "bike-ride-tracker": {
    slug: "bike-ride-tracker",
    eyebrow: "For cyclists",
    title: "Bike Ride Tracker for iPhone & Android",
    description:
      "Free bicycle ride tracker for iPhone and Android. Record rides with GPS, see live speed and distance, save recaps, and track weekly progress.",
    keywords: [
      "bike ride tracker",
      "bike ride tracker iphone",
      "bike ride tracker android",
      "cycling tracker app",
      "inazu cycling",
      "bicycle ride logger",
      "gps bike tracker free",
      "cycle ride tracking app",
    ],
    intro:
      "INAZU records your bike rides with GPS and shows speed and distance live on the map. No calorie counters or training plans. Just your rides.",
    sections: [
      {
        title: "Start riding, start tracking",
        body: "Pick your bike from the garage and tap start. Distance, speed, and time update on the map as you ride.",
        bullets: [
          "Works for road, gravel, and city loops",
          "Live route and stats during the session",
          "Save rides with notes and custom titles",
          "Location used only during an active ride",
        ],
      },
      {
        title: "Progress over time",
        body: "Weekly charts and a monthly calendar show how much you have ridden. Every ride stays in your history.",
      },
      {
        title: "Connect with other riders",
        body: "Search for riders, follow them, and compare on the leaderboards. Want privacy? Make your profile private.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "ride-tracking", "vehicle-garage"],
  },
  "ride-tracking": {
    slug: "ride-tracking",
    eyebrow: "Core feature",
    title: "GPS Ride Tracking App for iPhone & Android",
    description:
      "INAZU is a free GPS ride tracker for bikes and cars on iPhone and Android. Live route and speed, screen-off recording, saved recaps, and three ride modes.",
    keywords: [
      "gps ride tracker",
      "ride tracking app iphone",
      "ride tracking app android",
      "inazu ride tracker",
      "inazu app",
      "track rides iphone",
      "live gps ride tracking",
      "ride recorder app",
    ],
    intro:
      "Start a ride, watch your route and stats update on the map, and save a recap when you stop. Everything else in INAZU is built on this.",
    sections: [
      {
        title: "How ride tracking works",
        body: "Open the Ride tab, pick a vehicle, and go. INAZU uses GPS only while the ride is running, recording your path with live distance, speed, and time.",
        bullets: [
          "Route on the map while the session is active",
          "Pause and resume without losing the ride",
          "Keeps recording with the screen off",
          "No location tracking outside an active ride",
        ],
      },
      {
        title: "What you get when you save",
        body: "You get a recap with your route, stats, a speed chart, and notes. Profile and garage totals update on save.",
      },
      {
        title: "Free on iPhone and Android",
        body: "INAZU is free on the App Store (iOS 15.1+) and Google Play (Android 7.0+). Crews, group rides, and leaderboards are included.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "car-trip-tracker", "bike-ride-tracker"],
  },
  "vehicle-garage": {
    slug: "vehicle-garage",
    eyebrow: "Core feature",
    title: "Vehicle Garage App for Bikes & Cars",
    description:
      "Manage bikes and cars in your INAZU garage. Pick a vehicle before each ride, keep stats linked, and show your fleet on your public profile.",
    keywords: [
      "vehicle garage app",
      "bike garage app",
      "car garage tracker",
      "inazu garage",
      "motorcycle garage app",
      "bike and car garage",
      "vehicle profile app iphone",
    ],
    intro:
      "Your garage is the home for every bike and car you ride with INAZU. Add your vehicles once, pick the right one before each session, and keep your activity history tied to the rides that matter.",
    sections: [
      {
        title: "Add bikes and cars to your profile",
        body: "Sport bikes, commuters, bicycles, weekend cars: add whatever you ride. Each ride is saved against the vehicle you used.",
        bullets: [
          "Add multiple bikes and cars",
          "Choose a vehicle before each ride",
          "Garage visible on public profiles",
          "Stats update when you save a session",
        ],
      },
      {
        title: "Garage-linked stats",
        body: "Save a ride and your vehicle and profile totals update. No spreadsheets.",
      },
      {
        title: "Built for enthusiasts",
        body: "Your garage shows on your public profile, so other riders can see what you ride.",
      },
    ],
    relatedSlugs: ["ride-tracking", "rider-profile", "share-rides"],
  },
  "share-rides": {
    slug: "share-rides",
    eyebrow: "Sharing",
    title: "Share Ride Cards to Instagram & WhatsApp",
    description:
      "Turn a motorcycle, bike, or car ride into a share card with your route and stats. Post it to Instagram Stories, send it on WhatsApp, or share a link.",
    keywords: [
      "share motorcycle ride",
      "share ride stats",
      "ride sharing app iphone",
      "inazu share ride",
      "activity sharing app",
      "share car trip stats",
      "motorcycle ride card share",
    ],
    intro:
      "Every saved ride can become a share card with your route, stats, and vehicle. No screenshots or cropping.",
    sections: [
      {
        title: "Share from any saved ride",
        body: "Open a saved ride, pick a card, and send it. Friends who tap the link can open the ride in the app or in a browser.",
        bullets: [
          "Share cards from saved ride recaps",
          "Copy a link to open in the app or browser",
          "Send to WhatsApp or Instagram Stories",
          "Works for bike and car sessions",
        ],
      },
      {
        title: "Profile links too",
        body: "Share your INAZU profile link so others can see your garage, stats, and public rides.",
      },
      {
        title: "You stay in control",
        body: "Nothing is shared unless you share it. Make your profile private to hide your stats and rides.",
      },
    ],
    relatedSlugs: ["rider-profile", "ride-tracking", "motorcycle-ride-tracker"],
  },
  "ride-memories": {
    slug: "ride-memories",
    eyebrow: "Memories",
    title: "Ride Memories & Photos for Bikes & Cars",
    description:
      "Add photos to your rides and group rides in INAZU. The pictures stay with the GPS route they came from.",
    keywords: [
      "ride memories app",
      "motorcycle ride photos",
      "car trip photos app",
      "inazu memories",
      "ride photo journal",
      "cycling ride memories",
      "gps ride photos iphone",
    ],
    intro:
      "Numbers only tell you so much. Add photos to a ride and they stay with its route and stats.",
    sections: [
      {
        title: "Photos on your rides",
        body: "Attach photos to any saved ride. They show up next to the route and stats when you open it later.",
        bullets: [
          "Attach photos to saved ride recaps",
          "Keep memories tied to the right session",
          "Review route, stats, and photos in one place",
          "Works for bikes, motorcycles, and cars",
        ],
      },
      {
        title: "Memories on your profile",
        body: "Photos from your rides collect on your profile, so people see where you have been, not just how far.",
      },
      {
        title: "Group ride albums",
        body: "After a crew ride, everyone can add their photos to one shared album for that ride.",
      },
    ],
    relatedSlugs: ["share-rides", "ride-tracking", "vehicle-garage"],
  },
  "rider-profile": {
    slug: "rider-profile",
    eyebrow: "Profile",
    title: "Rider Profile for Bikes & Cars",
    description:
      "A rider profile with your garage, stats, photos, and ride history, plus a link you can share. Free on iPhone and Android.",
    keywords: [
      "rider profile app",
      "motorcycle rider profile",
      "driver profile app iphone",
      "inazu profile",
      "share rider profile",
      "bike enthusiast profile",
      "car enthusiast profile app",
    ],
    intro:
      "Your INAZU profile shows your garage, stats, rides, and photos. Share the link with anyone.",
    sections: [
      {
        title: "Garage and stats in one place",
        body: "Show the bikes and cars you ride, with distance and ride totals over time.",
        bullets: [
          "Public garage for bikes and cars",
          "Weekly and monthly distance stats",
          "Saved ride history on your profile",
          "Private profile option when you prefer",
        ],
      },
      {
        title: "Share your profile link",
        body: "Copy your profile link and send it anywhere. Friends can see your public garage, stats, and rides, then follow you in the app.",
      },
      {
        title: "Connect with other riders",
        body: "Search for riders and follow them. Compete on global and following leaderboards, or keep it inside your crew.",
      },
    ],
    relatedSlugs: ["vehicle-garage", "share-rides", "crews"],
  },
  "ride-modes": {
    slug: "ride-modes",
    eyebrow: "Modes",
    title: "Standard, Sprint & Circuit Ride Modes",
    description:
      "Three GPS ride modes for bikes and cars: Standard for any ride, Sprint to race the clock to a finish, and Circuit for lap timing on go-karts and track days.",
    keywords: [
      "inazu sprint",
      "inazu circuit",
      "go kart tracker",
      "gps lap timer",
      "sprint race tracker",
      "ride modes app",
      "circuit mode gps",
    ],
    intro:
      "Standard records any ride. Sprint times you from the start to a finish pin. Circuit times every lap through a gate you draw on the map.",
    sections: [
      {
        title: "Standard — open world",
        body: "No finish line. Start and ride. Use it for tours, commutes, and evening loops.",
        bullets: [
          "Live map, distance, and top speed",
          "Keeps recording with the screen off",
          "Save the recap with notes and photos",
        ],
      },
      {
        title: "Sprint — race to a finish",
        body: "Drop a finish pin and go. The clock stops when you reach it, so friends can race the same route and compare.",
        bullets: [
          "Pick a finish on the map",
          "Race the clock to cross it",
          "Compare finish time and top speed",
        ],
      },
      {
        title: "Circuit — draw a gate, time laps",
        body: "Draw a start/finish line on the map and INAZU times each lap as you cross it. Made for go-karts, track days, and any loop you run again and again.",
        bullets: [
          "Draw the gate on the map",
          "Every lap timed",
          "Works with crew group rides too",
        ],
      },
    ],
    relatedSlugs: ["crews", "ride-tracking", "share-rides"],
  },
  crews: {
    slug: "crews",
    eyebrow: "Crews",
    title: "Crews, Group Rides & Shared Leaderboards",
    description:
      "Create a crew, invite friends with a link, and post group rides in Standard, Sprint, or Circuit mode. Each ride gets its own leaderboard and photo album.",
    keywords: [
      "inazu crews",
      "group ride app",
      "crew ride tracker",
      "group motorcycle ride",
      "go kart group timing",
      "ride leaderboard app",
      "crew invite link",
    ],
    intro:
      "A crew is the group you ride with. Invite them with a link, post a ride, and everyone's session lands on the same leaderboard and photo album.",
    sections: [
      {
        title: "Invite your people",
        body: "Send an invite link from the app. Friends tap it and land in your crew.",
        bullets: [
          "Public or private crews",
          "Invite links that open the app",
          "Roles for who can post rides",
        ],
      },
      {
        title: "Group rides in every mode",
        body: "Post a Standard, Sprint, or Circuit ride with a time and meeting point. Riders RSVP and start from the group ride, so their session counts toward it.",
      },
      {
        title: "Photos and a leaderboard for every ride",
        body: "Photos go into the group ride's shared album. The leaderboard ranks riders by distance, top speed, or total time.",
      },
    ],
    relatedSlugs: ["ride-modes", "share-rides", "rider-profile"],
  },
};

/** `/crews` is served by `app/crews/page.tsx` (join deep link lives under the same segment). */
export const landingPageSlugs = Object.keys(landingPages).filter((slug) => slug !== "crews");

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPages[slug];
}
