import { preload } from "react-dom";
import { appStoreUrl, playStoreUrl } from "@/lib/site-config";
import { APP_TOUR_POSTER } from "@/lib/home-videos";
import { HeroRide } from "./hero-ride";

export function HomeHero() {
  preload(APP_TOUR_POSTER, { as: "image", fetchPriority: "high" });

  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__pin">
        <div className="container hero__grid">
          <div>
            <h1 id="hero-title">Ride. Record. Rank. Flex.</h1>
            <p className="lead">
              The GPS ride tracker for motorcycles, bikes and cars. Time sprints and laps, then outrank your crew.
            </p>
            <div className="hero__actions">
              <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Download on the App Store
              </a>
              <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Get it on Google Play
              </a>
            </div>
            <p className="hero__note">Free on iPhone and Android.</p>
          </div>
          <HeroRide />
        </div>
      </div>
    </section>
  );
}
