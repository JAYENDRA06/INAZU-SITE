import { APP_SCREENS } from "@/lib/home-videos";

export type LandingPageSection = {
  title: string;
  body: string;
  bullets?: string[];
  link?: { label: string; href: string };
};

type LandingPageImage = { src: string; alt: string; width: number; height: number };

const images = {
  liveRide: {
    src: APP_SCREENS.liveRide,
    alt: "INAZU ride screen mid ride: the map with GPS acquired, distance and current speed, and Finish and Resume buttons",
    width: 384,
    height: 832,
  },
  rideDetail: {
    src: APP_SCREENS.rideDetail,
    alt: "A saved INAZU ride: route on the map, 9.13 km, 23 min 40 s moving, average speed and 89.9 km/h top speed",
    width: 384,
    height: 832,
  },
  speedChart: {
    src: APP_SCREENS.speedChart,
    alt: "Performance panel and speed chart for a saved ride in INAZU",
    width: 384,
    height: 832,
  },
  stats: {
    src: APP_SCREENS.stats,
    alt: "Rider stats in INAZU: longest ride, fastest speed, total distance, and weekly distance chart",
    width: 384,
    height: 832,
  },
  shareCard: {
    src: APP_SCREENS.shareCard,
    alt: "An INAZU share card with a ride's route map, distance, time, average speed, and top speed",
    width: 554,
    height: 988,
  },
} satisfies Record<string, LandingPageImage>;

export type LandingPage = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  keywords: string[];
  intro: string;
  image?: LandingPageImage;
  /** Rows are [feature, INAZU, competitor]. Keep every claim checkable against the competitor's own pages. */
  comparison?: { competitor: string; rows: [string, string, string][] };
  sections: LandingPageSection[];
  relatedSlugs: string[];
};

export const landingPages: Record<string, LandingPage> = {
  "motorcycle-ride-tracker": {
    slug: "motorcycle-ride-tracker",
    eyebrow: "For riders",
    title: "Free Motorcycle Ride Tracker for iPhone & Android",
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
      "track motorcycle rides free",
      "motorcycle ride tracker no subscription",
      "motorcycle ride log app",
    ],
    intro:
      "INAZU records every motorcycle ride with GPS: where you went, how fast, and for how long. Save the ride, look back at the route later, and keep all your bikes in one garage.",
    image: images.liveRide,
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
      {
        title: "How do I track motorcycle rides without a subscription?",
        body: "Install INAZU, add your bike to the garage, and tap start before you set off. Recording, ride history, crews, and leaderboards are all free, with no limit on how many rides you save.",
      },
      {
        title: "Does it record with the phone in my pocket?",
        body: "Yes. Start the ride, lock the phone, and put it in a pocket, tank bag, or mount. INAZU keeps recording with the screen off, which also saves battery compared with leaving the map open.",
      },
      {
        title: "Can I record a group motorcycle ride?",
        body: "Yes. Create a crew, post the ride with a time and meeting point, and share the invite link. Everyone records on their own phone and the ride gets one leaderboard and one photo album.",
        link: { label: "See how crews and group rides work", href: "/crews" },
      },
      {
        title: "Is this an anti-theft GPS tracker?",
        body: "No. INAZU records rides you start yourself, using your phone. It is not a device hidden on the bike, and it cannot find a stolen motorcycle.",
      },
      {
        title: "Can I use Strava for motorcycle rides instead?",
        body: "Strava's guidelines do not allow motorcycle activities. INAZU is built for them.",
        link: { label: "Compare INAZU and Strava for motorcycles", href: "/strava-alternative-motorcycle" },
      },
    ],
    relatedSlugs: ["strava-alternative-motorcycle", "ride-tracking", "vehicle-garage"],
  },
  "car-trip-tracker": {
    slug: "car-trip-tracker",
    eyebrow: "For drivers",
    title: "Free Car Trip Tracker for iPhone & Android",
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
      "track my drives app",
      "app to record driving route and top speed",
      "drive log app free",
    ],
    intro:
      "Log a scenic drive, a daily commute, or a weekend run. INAZU records the route with GPS, saves a recap, and keeps your cars next to your bikes in one garage.",
    image: images.rideDetail,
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
      {
        title: "How do I track my drives and top speed?",
        body: "Add your car, start a session, and drive. When you finish, the saved trip shows the route, distance, moving time, average speed, top speed, and a speed chart you can scroll through.",
      },
      {
        title: "Does it start recording automatically?",
        body: "No. You tap start and finish yourself, so it never logs a trip you did not mean to record. Location is used only while a session is running.",
      },
      {
        title: "Can I time laps in my car?",
        body: "Yes, on a track day or private circuit. Draw a start/finish line on the map in Circuit mode and INAZU times each lap.",
        link: { label: "More on the GPS lap timer", href: "/gps-lap-timer" },
      },
      {
        title: "Can I use it as a mileage log for work?",
        body: "It is not built for that. INAZU keeps your trip history in the app, but it does not export mileage reports or split business and personal trips. Use a dedicated mileage app for tax claims.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "ride-tracking", "vehicle-garage"],
  },
  "bike-ride-tracker": {
    slug: "bike-ride-tracker",
    eyebrow: "For cyclists",
    title: "Free Bike Ride Tracker for iPhone & Android",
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
      "bike ride tracker no subscription",
      "free cycling gps app",
      "bike ride tracker without sensors",
    ],
    intro:
      "INAZU records your bike rides with GPS and shows speed and distance live on the map. No calorie counters or training plans. Just your rides.",
    image: images.stats,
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
      {
        title: "Do I need a bike computer or sensors?",
        body: "No. Your phone's GPS gives you route, distance, and speed. INAZU does not read heart rate, cadence, or power meters, so if you train by those numbers a bike computer is the better tool.",
      },
      {
        title: "Is there a free bike ride tracker without a subscription?",
        body: "INAZU is one. Recording, history, weekly charts, crews, and leaderboards are free.",
      },
      {
        title: "Can I race friends on the same route?",
        body: "Yes. Sprint mode times you to a finish pin you drop on the map, so friends can ride the same route and compare. Circuit mode times laps of a loop.",
        link: { label: "See all three ride modes", href: "/ride-modes" },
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
      "ride tracker that works with screen off",
      "gps ride tracker battery",
      "free gps ride tracker no subscription",
    ],
    intro:
      "Start a ride, watch your route and stats update on the map, and save a recap when you stop. Everything else in INAZU is built on this.",
    image: images.liveRide,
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
      {
        title: "Does GPS ride tracking drain the battery?",
        body: "GPS uses power on any phone, and the screen uses a lot more. Start the ride and lock the phone, and INAZU keeps recording. For a full day out, carry a power bank or use a charging mount.",
      },
      {
        title: "How accurate is phone GPS for speed and distance?",
        body: "Good in the open, weaker near tall buildings, under thick trees, and in tunnels. Keep the phone where it has a view of the sky, and wait for the GPS signal before you set off.",
      },
      {
        title: "Who can see my rides?",
        body: "You decide. With a public profile, other riders can see your rides and stats. Set your profile to private to hide them.",
        link: { label: "Read more about rider profiles", href: "/rider-profile" },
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
    image: images.shareCard,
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
    image: images.stats,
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
    relatedSlugs: ["gps-lap-timer", "crews", "ride-tracking"],
  },
  "gps-lap-timer": {
    slug: "gps-lap-timer",
    eyebrow: "Lap timer",
    title: "GPS Lap Timer for Go-Karts & Track Days",
    description:
      "Free GPS lap timer for iPhone and Android. Draw a start/finish line on the map and INAZU times every lap. No beacon, no track list, no extra hardware.",
    keywords: [
      "gps lap timer",
      "free lap timer app",
      "go kart lap timer app",
      "karting lap timer",
      "track day lap timer",
      "motorcycle lap timer app",
      "lap timer app android",
      "lap timer app iphone",
    ],
    intro:
      "Turn your phone into a lap timer. Draw a start/finish line anywhere on the map, start the session, and INAZU logs a lap each time you cross it.",
    image: images.speedChart,
    sections: [
      {
        title: "How to time laps with your phone",
        body: "Circuit mode needs a phone with GPS and an outdoor track. There is no track database to search, so it works at a local kart track or a private loop nobody has mapped.",
        bullets: [
          "Open the Ride tab and choose Circuit",
          "Draw the start/finish gate across the track on the map",
          "Start, put the phone away, and cross the gate to begin lap 1",
          "See your current, last, and best lap during the session",
          "Save it to look back at each lap",
        ],
      },
      {
        title: "Race your friends at the kart track",
        body: "Post the session as a Circuit group ride in your crew. Everyone records on their own phone, and the results land on one leaderboard with a shared photo album.",
      },
      {
        title: "How accurate is a phone GPS lap timer?",
        body: "INAZU shows lap times to the second, which suits rental karts, practice, and friendly competition. Phone GPS is not a transponder. If you are chasing tenths, use a dedicated timing system or an app paired with an external GPS receiver. Indoor tracks block GPS, so Circuit works outdoors only.",
      },
    ],
    relatedSlugs: ["ride-modes", "crews", "racechrono-alternative"],
  },
  "strava-alternative-motorcycle": {
    slug: "strava-alternative-motorcycle",
    eyebrow: "Compare",
    title: "Strava Alternative for Motorcycles & Cars",
    description:
      "Strava does not allow motorcycle activities. INAZU is a free alternative for motorcycles and cars, with GPS tracking, crews, leaderboards, and ride cards.",
    keywords: [
      "strava alternative motorcycle",
      "strava for motorcycles",
      "strava for bikers",
      "strava for cars",
      "apps like strava for motorcycle",
      "can you use strava on a motorcycle",
    ],
    intro:
      "Strava is built for human-powered sport, and its guidelines say motorcycle activities are not allowed. INAZU gives riders and drivers the parts they miss: tracked rides, friends, leaderboards, and something to share.",
    image: images.rideDetail,
    comparison: {
      competitor: "Strava",
      rows: [
        ["Made for", "Motorcycles, cars, bicycles", "Running, cycling, and other sports"],
        ["Motorcycle activities", "Yes", "Not allowed"],
        ["Racing a route", "Sprint to a finish pin you drop", "Segments"],
        ["Lap timing on a gate you draw", "Yes, Circuit mode", "Not listed"],
        ["Groups", "Crews with a leaderboard for each ride", "Clubs"],
        ["Training analysis and watch sync", "No", "Yes"],
        ["Price", "Free", "Free, with a paid subscription"],
      ],
    },
    sections: [
      {
        title: "Can you use Strava on a motorcycle?",
        body: "Not under its rules. Strava's segment leaderboard guidelines state that motorcycle activities are not allowed and that you cannot log them as a Ride or E-Bike Ride. Motorbike speeds would also wreck the leaderboards for cyclists.",
      },
      {
        title: "What INAZU does instead",
        body: "Record any ride or drive with GPS, save the route with a speed chart and photos, and share a ride card to Instagram Stories or WhatsApp.",
        bullets: [
          "Follow riders and compare on leaderboards",
          "Start a crew and post group rides",
          "Keep every bike and car in one garage",
          "Keep your profile private if you prefer",
        ],
      },
      {
        title: "When to stay with Strava",
        body: "If you mostly run or cycle and want training analysis, heart rate, or smartwatch sync, Strava is the better fit. Plenty of people keep Strava for the bicycle and use INAZU for the motorbike.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "crews", "rever-alternative"],
  },
  "rever-alternative": {
    slug: "rever-alternative",
    eyebrow: "Compare",
    title: "REVER Alternative: Free Ride Tracker",
    description:
      "Comparing REVER and INAZU? INAZU is a free motorcycle ride tracker with sprint races, lap timing, and crew leaderboards. See what each app does better.",
    keywords: [
      "rever alternative",
      "apps like rever",
      "rever app alternative free",
      "inazu vs rever",
      "free motorcycle ride tracker",
    ],
    intro:
      "REVER plans and navigates motorcycle and off-road trips. INAZU records the ride and turns it into a contest with your crew. Which one fits depends on what you want before and after the ride.",
    image: images.liveRide,
    comparison: {
      competitor: "REVER",
      rows: [
        ["Best at", "Recording rides and racing friends", "Planning routes and navigating"],
        ["Ride recording", "Yes", "Yes"],
        ["Sprint to a finish pin", "Yes", "Not listed"],
        ["Lap timing on a gate you draw", "Yes, Circuit mode", "Not listed"],
        ["Route planner", "No", "Yes"],
        ["Voice navigation, offline maps, GPX", "No", "Yes, with PRO"],
        ["Vehicles", "Motorcycles, cars, bicycles", "Motorcycles, ATVs, 4x4s, snowmobiles"],
        ["Price", "Free, no paid plan", "Free, with a paid PRO plan"],
      ],
    },
    sections: [
      {
        title: "Choose INAZU if you ride with friends",
        body: "Create a crew, send the invite link, and post a ride in Standard, Sprint, or Circuit mode. Each group ride gets its own leaderboard and photo album, and nothing sits behind a paid plan.",
      },
      {
        title: "Choose REVER if you need a route planner",
        body: "INAZU does not plan routes. For twisty-road routing, off-road planning, voice directions, or offline maps, REVER is built for that job.",
      },
      {
        title: "You can use both",
        body: "Plan the trip in one app and record it in INAZU. It keeps recording with the screen off or while another app is open.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "crews", "calimoto-alternative"],
  },
  "calimoto-alternative": {
    slug: "calimoto-alternative",
    eyebrow: "Compare",
    title: "calimoto Alternative for Tracking Rides",
    description:
      "Looking for a calimoto alternative to record rides for free? INAZU tracks route, speed, and distance, and adds crews, sprints, and lap timing.",
    keywords: [
      "calimoto alternative",
      "calimoto alternative free",
      "apps like calimoto",
      "inazu vs calimoto",
      "free motorcycle tracking app",
    ],
    intro:
      "calimoto finds you a curvy road and guides you along it. INAZU is for the ride itself: record it, compare it with friends, and share it. If recording is all you need, you can do it free.",
    image: images.rideDetail,
    comparison: {
      competitor: "calimoto",
      rows: [
        ["Best at", "Recording rides and racing friends", "Finding and navigating twisty roads"],
        ["Ride recording", "Yes, free", "Yes"],
        ["Crews with a leaderboard for each ride", "Yes", "Not listed"],
        ["Sprint and lap timing", "Yes", "Not listed"],
        ["Twisty route planner", "No", "Yes"],
        ["Voice navigation and offline maps", "No", "Yes, offline maps with Premium"],
        ["Lean angle", "No", "Yes, with Premium"],
        ["Price", "Free, no paid plan", "Free, with paid Premium"],
      ],
    },
    sections: [
      {
        title: "Choose INAZU to record and compare",
        body: "Every ride keeps its route, top speed, moving time, speed chart, photos, and the bike you rode. Crews and leaderboards let you settle who covered the most ground.",
      },
      {
        title: "Choose calimoto to find the road",
        body: "INAZU does not plan routes or measure lean angle. If you want an app to build a curvy loop and talk you through it, calimoto is the right tool.",
      },
      {
        title: "Works for cars and bicycles too",
        body: "calimoto is for motorcycles. INAZU keeps your motorcycles, cars, and bicycles in one garage and saves each ride against the one you used.",
      },
    ],
    relatedSlugs: ["motorcycle-ride-tracker", "share-rides", "rever-alternative"],
  },
  "racechrono-alternative": {
    slug: "racechrono-alternative",
    eyebrow: "Compare",
    title: "RaceChrono Alternative: Simple Lap Timer",
    description:
      "A free, simpler alternative to RaceChrono for karting and casual track days. Draw a gate, time your laps, and race friends on one leaderboard.",
    keywords: [
      "racechrono alternative",
      "harrys laptimer alternative",
      "free lap timer app",
      "apps like racechrono",
      "inazu vs racechrono",
      "simple karting lap timer",
    ],
    intro:
      "RaceChrono is a serious data logger for motorsport. INAZU is for the other track day: you and your friends at the kart track, wanting lap times and a winner without a setup session.",
    image: images.speedChart,
    comparison: {
      competitor: "RaceChrono Pro",
      rows: [
        ["Best at", "Casual laps with friends", "Motorsport data analysis"],
        ["Draw your own start/finish line", "Yes", "Yes"],
        ["Pre-made track library", "No", "Yes, over 2,600 tracks"],
        ["Sectors and predictive timing", "No", "Yes"],
        ["External GPS and OBD-II", "No", "Yes"],
        ["Video with data overlay", "No", "Yes"],
        ["Crews, group rides, shared albums", "Yes", "Not listed"],
        ["Everyday ride tracking", "Yes", "Not its focus"],
        ["Price", "Free", "Paid app"],
      ],
    },
    sections: [
      {
        title: "Choose INAZU for karting with friends",
        body: "Draw the gate, post a Circuit group ride, and everyone's session lands on the same leaderboard. Between track days, the same app records your normal rides and drives.",
      },
      {
        title: "Choose RaceChrono to find tenths",
        body: "INAZU shows laps to the second using your phone's GPS. If you want sector times, delta graphs, external GPS receivers, or video overlays, get RaceChrono or Harry's LapTimer.",
      },
    ],
    relatedSlugs: ["gps-lap-timer", "ride-modes", "crews"],
  },
  crews: {
    slug: "crews",
    eyebrow: "Crews",
    title: "Group Ride App for Motorcycles, Bikes & Cars",
    description:
      "Free group ride app for iPhone and Android. Create a crew, invite friends with a link, and post rides that each get their own leaderboard and photo album.",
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
