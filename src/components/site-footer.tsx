import { appStoreUrl, playStoreUrl } from "@/lib/site-config";

const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Features", href: "/#features" },
  { label: "FAQ", href: "/faq" },
  { label: "Support", href: "/support" },
  { label: "Privacy", href: "/privacy" },
  { label: "Delete account", href: "/delete-account" },
  { label: "Terms", href: "/terms" },
];

const guideLinks = [
  { label: "Ride tracking", href: "/ride-tracking" },
  { label: "Ride modes", href: "/ride-modes" },
  { label: "GPS lap timer", href: "/gps-lap-timer" },
  { label: "Crews", href: "/crews" },
  { label: "Share rides", href: "/share-rides" },
  { label: "Ride memories", href: "/ride-memories" },
  { label: "Rider profile", href: "/rider-profile" },
  { label: "Motorcycle tracker", href: "/motorcycle-ride-tracker" },
  { label: "Car trip tracker", href: "/car-trip-tracker" },
  { label: "Bike ride tracker", href: "/bike-ride-tracker" },
  { label: "Vehicle garage", href: "/vehicle-garage" },
  { label: "Strava alternative", href: "/strava-alternative-motorcycle" },
  { label: "REVER alternative", href: "/rever-alternative" },
  { label: "calimoto alternative", href: "/calimoto-alternative" },
  { label: "RaceChrono alternative", href: "/racechrono-alternative" },
];

export function SiteFooter() {
  return (
    <footer className="foot">
      <div className="container">
        <p className="foot__mast" aria-hidden>
          INAZU
        </p>
        <div className="foot__cols">
          <div>
            <p className="foot__about">GPS ride tracking for bikes and cars. Free on iPhone and Android.</p>
            <ul style={{ marginTop: "var(--space-lg)" }}>
              <li>
                <a href={appStoreUrl} target="_blank" rel="noopener noreferrer">
                  App Store
                </a>
              </li>
              <li>
                <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">
                  Google Play
                </a>
              </li>
            </ul>
          </div>
          <nav aria-labelledby="foot-site">
            <h2 id="foot-site">Site</h2>
            <ul>
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="foot-guides" className="foot__guides">
            <h2 id="foot-guides">Guides</h2>
            <ul>
              {guideLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="foot__legal">
          <span>© 2026 INAZU</span>
          <a href="mailto:hello@inazu.app">hello@inazu.app</a>
        </div>
      </div>
    </footer>
  );
}
