import { ArrowRight } from "lucide-react";
import { appStoreUrl, playStoreUrl, siteTagline } from "@/lib/site-config";
import { HOME_HERO_IMAGE } from "@/lib/home-images";
import { HomeImage } from "./home-image";

export function HomeHero() {
  return (
    <section
      id="hero"
      className="home-hero relative flex min-h-svh flex-col justify-center pb-12 pt-24 sm:pb-16 sm:pt-28"
    >
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">{siteTagline}</p>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,4.5rem)] font-bold leading-[1.02] tracking-tight text-(--text-strong)">
              Race the map.
              <span className="text-(--accent)"> Keep the crew.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-(--text-muted)">
              Track any ride on a bike or in a car. Race to a finish pin, time laps on a gate you
              draw, then see who won on your crew&apos;s leaderboard.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Download on the App Store
                <ArrowRight className="h-4 w-4" />
              </a>
              <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Get it on Google Play
              </a>
            </div>
          </div>

          <HomeImage src={HOME_HERO_IMAGE} alt="INAZU app" className="lg:justify-end" priority />
        </div>
      </div>
    </section>
  );
}
