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
    title: "Motorcycle Ride Tracker for iPhone",
    description:
      "Track motorcycle rides on iPhone with INAZU. GPS route on the map, live speed and distance, saved recaps, and a garage for your bikes. Free on the App Store.",
    keywords: [
      "motorcycle ride tracker",
      "motorcycle ride tracker iphone",
      "track motorcycle rides",
      "inazu motorcycle",
      "gps motorcycle tracker",
      "motorcycle trip logger",
      "motorbike ride tracker app",
    ],
    intro:
      "INAZU is built for motorcycle enthusiasts who want a clean ride log—not clutter. Record every session with GPS, review your route and stats after you save, and keep your bikes organized in one garage.",
    sections: [
      {
        title: "Live tracking on the road",
        body: "Start from the Ride tab, pick your bike, and ride. INAZU shows your route on the map with live distance, speed, and duration. Background tracking keeps the session going when your screen is off—during an active ride only.",
        bullets: [
          "GPS route on the map while you ride",
          "Live distance, speed, and elapsed time",
          "Pause, resume, finish, and save with notes",
          "Emergency contacts quick access while riding",
        ],
      },
      {
        title: "Recaps worth reopening",
        body: "Every saved ride includes your full path, session stats, a speed vs distance chart, and any notes you added. Keep touring days for you — race nights belong on Sprint, Circuit, and crew boards when you want the rivalry.",
      },
      {
        title: "Your garage, your bikes",
        body: "Add each motorcycle to your profile garage and choose the right bike before every session. Vehicle-linked stats update when you save so your profile reflects the rides that matter to you.",
      },
    ],
    relatedSlugs: ["bike-ride-tracker", "ride-tracking", "vehicle-garage"],
  },
  "car-trip-tracker": {
    slug: "car-trip-tracker",
    eyebrow: "For drivers",
    title: "Car Trip Tracker for iPhone",
    description:
      "Log car trips with INAZU on iPhone. GPS tracking, live stats, saved route recaps, and a garage for your cars. Free ride companion for enthusiasts.",
    keywords: [
      "car trip tracker",
      "car trip tracker iphone",
      "drive tracker app",
      "inazu car tracker",
      "gps car trip logger",
      "road trip tracker app",
      "vehicle trip recorder iphone",
    ],
    intro:
      "Whether you are logging a scenic drive, a regular commute, or a weekend run, INAZU gives car enthusiasts the same focused tracking experience as riders—GPS sessions, saved recaps, and a garage that stays in sync.",
    sections: [
      {
        title: "Track every drive with GPS",
        body: "Pick a car from your garage and start a session from the Ride tab. INAZU records your route and shows live distance, speed, and duration on the map.",
        bullets: [
          "Full route visible during the session",
          "Background tracking during an active drive",
          "Save with a title and notes when you finish",
          "Weekly distance and progress stats",
        ],
      },
      {
        title: "Trip history you can review",
        body: "Saved drives include route details, max speed, distance, movement time, and a speed vs distance chart. Edit or delete your own activities anytime.",
      },
      {
        title: "One profile for bikes and cars",
        body: "INAZU is a home for enthusiasts on two wheels and four. Keep cars and bikes in the same garage and track whichever you are taking out today.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "ride-tracking", "vehicle-garage"],
  },
  "bike-ride-tracker": {
    slug: "bike-ride-tracker",
    eyebrow: "For cyclists",
    title: "Bike Ride Tracker for iPhone",
    description:
      "Track bicycle rides with INAZU on iPhone. GPS route recording, live stats, saved recaps, and weekly progress. Free app for bike enthusiasts.",
    keywords: [
      "bike ride tracker",
      "bike ride tracker iphone",
      "cycling tracker app",
      "inazu cycling",
      "bicycle ride logger",
      "gps bike tracker free",
      "cycle ride tracking app",
    ],
    intro:
      "INAZU helps cyclists record every ride with GPS, follow live stats on the map, and save clean recaps when the session is done—without the noise of a generic fitness app.",
    sections: [
      {
        title: "Start riding, start tracking",
        body: "Choose your bike from the garage and tap start. INAZU records your GPS path and updates distance, speed, and duration in real time on the map.",
        bullets: [
          "Works for road, gravel, and city loops",
          "Live route and stats during the session",
          "Save rides with notes and custom titles",
          "Location used only during an active ride",
        ],
      },
      {
        title: "Progress over time",
        body: "Weekly and monthly views show your distance and activity momentum. Whether you ride for memories or to push pace, your history stays organized in one place.",
      },
      {
        title: "Connect with other riders",
        body: "Public profiles, follow other riders, and search for users. Prefer privacy? Hide your stats and activities with a private profile option.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "ride-tracking", "vehicle-garage"],
  },
  "ride-tracking": {
    slug: "ride-tracking",
    eyebrow: "Core feature",
    title: "GPS Ride Tracking App for iPhone",
    description:
      "INAZU is a GPS ride tracking app for bikes and cars on iPhone. Live stats, route on the map, background recording during active rides, and saved session recaps.",
    keywords: [
      "gps ride tracker",
      "ride tracking app iphone",
      "inazu ride tracker",
      "inazu app",
      "track rides iphone",
      "live gps ride tracking",
      "ride recorder app",
    ],
    intro:
      "Ride tracking is the foundation of INAZU. Start a session, see your route and stats live on the map, and save a full recap when you are done—built for bike and car enthusiasts who want reliability first.",
    sections: [
      {
        title: "How ride tracking works",
        body: "Open the Ride tab, select a vehicle from your garage, and go. INAZU uses GPS during the active session to record your path and surface live distance, speed, and duration.",
        bullets: [
          "Route on the map while the session is active",
          "Pause and resume without losing the ride",
          "Background tracking when your screen is off",
          "No location tracking outside an active ride",
        ],
      },
      {
        title: "What you get when you save",
        body: "Finished rides become saved recaps with your path, stats, speed vs distance chart, and notes. Garage and profile totals update automatically on save.",
      },
      {
        title: "Available now on the App Store",
        body: "INAZU is free for iPhone and requires iOS 15.1 or later. Download today and start with focused ride tracking—more social and group features are on the way.",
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
        body: "Build a garage that reflects how you actually ride—sport bikes, daily drivers, bicycles, weekend cars, or all of the above. Each vehicle stays linked to the sessions you record with it.",
        bullets: [
          "Add multiple bikes and cars",
          "Choose a vehicle before each ride",
          "Garage visible on public profiles",
          "Stats update when you save a session",
        ],
      },
      {
        title: "Garage-linked stats",
        body: "When you finish and save a ride, vehicle and profile totals update. Review weekly distance and progress across your riding history without manual spreadsheets.",
      },
      {
        title: "Built for enthusiasts",
        body: "INAZU treats your garage as part of your identity as a rider or driver—not an afterthought. Show your fleet on your public profile and share rides or your profile link straight from the app.",
      },
    ],
    relatedSlugs: ["ride-tracking", "rider-profile", "share-rides"],
  },
  "share-rides": {
    slug: "share-rides",
    eyebrow: "Sharing",
    title: "Share Rides & Activity Cards on iPhone",
    description:
      "Share motorcycle and car rides from INAZU on iPhone. Activity cards, links, WhatsApp, and Stories—built for bike and car enthusiasts who want to show their sessions.",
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
      "Finished a ride worth talking about? INAZU lets you share saved sessions as clean activity cards—route, stats, and your vehicle—without screenshots or extra editing.",
    sections: [
      {
        title: "Share from any saved ride",
        body: "Open a saved recap and share it as a card or link. INAZU formats your session stats and route so friends see what mattered on that ride—not a cluttered export.",
        bullets: [
          "Share cards from saved ride recaps",
          "Copy a link to open in the app or browser",
          "Send to WhatsApp or Instagram Stories",
          "Works for bike and car sessions",
        ],
      },
      {
        title: "Profile links too",
        body: "Share your INAZU profile so others can see your garage, stats, and public activity. One link from the app—no separate social account required.",
      },
      {
        title: "You stay in control",
        body: "Sharing is always optional. Use a private profile to hide stats and activities, or keep things public when you want other riders to find you.",
      },
    ],
    relatedSlugs: ["rider-profile", "ride-tracking", "motorcycle-ride-tracker"],
  },
  "ride-memories": {
    slug: "ride-memories",
    eyebrow: "Memories",
    title: "Ride Memories & Photos for Bikes & Cars",
    description:
      "Add photos to rides and your INAZU profile on iPhone. Save ride memories alongside GPS recaps—built for motorcycle, car, and bike enthusiasts.",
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
      "Stats tell part of the story. INAZU Memories lets you attach photos to rides and your profile so every session can carry the moments that made it worth saving.",
    sections: [
      {
        title: "Photos on your rides",
        body: "Add images to saved ride recaps and build a visual history alongside your GPS path and stats. Great for scenic loops, group rides, and trips you want to reopen later.",
        bullets: [
          "Attach photos to saved ride recaps",
          "Keep memories tied to the right session",
          "Review route, stats, and photos in one place",
          "Works for bikes, motorcycles, and cars",
        ],
      },
      {
        title: "Memories on your profile",
        body: "Your profile can show more than numbers. Add photos that represent how you ride—your garage, your crew, or the roads you keep coming back to.",
      },
      {
        title: "Part of your ride companion",
        body: "Memories sit alongside GPS tracking, saved recaps, and your garage in one INAZU profile. Track the ride, save the recap, add the photo—without switching apps.",
      },
    ],
    relatedSlugs: ["share-rides", "ride-tracking", "vehicle-garage"],
  },
  "rider-profile": {
    slug: "rider-profile",
    eyebrow: "Profile",
    title: "Rider Profile for Bikes & Cars on iPhone",
    description:
      "Build a public rider or driver profile on INAZU for iPhone. Garage, stats, memories, activity history, and a shareable profile link for bike and car enthusiasts.",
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
      "Your INAZU profile is one home for how you ride—garage, weekly and monthly stats, saved activities, memories, and a link you can share with other enthusiasts.",
    sections: [
      {
        title: "Garage and stats in one place",
        body: "Show the bikes and cars you ride, plus distance and activity totals over time. Weekly and monthly views help you see momentum without digging through separate apps.",
        bullets: [
          "Public garage for bikes and cars",
          "Weekly and monthly distance stats",
          "Saved ride history on your profile",
          "Private profile option when you prefer",
        ],
      },
      {
        title: "Share your profile link",
        body: "Copy your INAZU profile URL and send it anywhere. Friends can see your public garage, stats, and activities—then follow you in the app.",
      },
      {
        title: "Connect with other riders",
        body: "Search for users, send friend requests, and follow riders and drivers who share your interests. Climb following and global boards — or keep rivalries inside your crew where the mode actually matters.",
      },
    ],
    relatedSlugs: ["vehicle-garage", "share-rides", "crews"],
  },
  "ride-modes": {
    slug: "ride-modes",
    eyebrow: "Modes",
    title: "Standard, Sprint & Circuit Ride Modes",
    description:
      "INAZU ride modes for bikes and cars: Standard free roam, Sprint finish-line races, and Circuit lap timing for go-karts and track days — GPS you can trust on real roads.",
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
      "Same GPS core, three different games. Standard for open roads, Sprint when you drop a finish and race the clock, Circuit when you draw a gate and time every lap — including go-kart nights.",
    sections: [
      {
        title: "Standard — open world",
        body: "No finish line. Start tracking and ride. Built for touring days, city loops, and any session where the destination is optional.",
        bullets: [
          "Live map, distance, and top speed",
          "Background GPS while the ride is active",
          "Save the recap with notes and photos",
        ],
      },
      {
        title: "Sprint — race to a finish",
        body: "Drop a finish pin and go. Point-to-point timing for canyon blasts, street challenges, and racing your friends to the same spot on a real map.",
        bullets: [
          "Pick a finish on the map",
          "Race the clock to cross it",
          "Compare finish time and top speed",
        ],
      },
      {
        title: "Circuit — draw a gate, time laps",
        body: "Sketch a start/finish line and INAZU counts crossings. Perfect for go-karting, track days, parking-lot loops, and any closed circuit you can run again and again.",
        bullets: [
          "Draw the gate once, reuse it",
          "Lap times and consistency",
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
      "Create INAZU crews, invite friends with a link, post Standard / Sprint / Circuit group rides, RSVP, race, then share memories and a board that matches the mode.",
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
      "Crews are the social layer on top of ride modes. Invite with a link, post the night, attach sessions, fill a memory wall, and climb a leaderboard that only that group ride cares about.",
    sections: [
      {
        title: "Invite your people",
        body: "Send an invite link from the app. Friends tap it on their phone and open straight into your crew — no hunting through menus.",
        bullets: [
          "Public or private crews",
          "Invite links that open the app",
          "Roles for who can post rides",
        ],
      },
      {
        title: "Group rides in every mode",
        body: "Post open-world, sprint, or circuit sessions with meetup windows and places. Riders RSVP, then start from the group ride so their session attaches to the night.",
      },
      {
        title: "Memories and a mode-aware board",
        body: "After the session, photos live on the group ride memory wall. The leaderboard uses the metric that fits the mode — distance, top speed, or total time — so a circuit night is not ranked like a touring day.",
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
