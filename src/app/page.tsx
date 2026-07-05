import { JsonLd } from "@/components/json-ld";
import { HomeDownload } from "@/components/home/download";
import { HomeFeatures } from "@/components/home/features";
import { HeroRoute } from "@/components/home/hero-route";
import { HomeHero } from "@/components/home/hero";
import { HomeRidePanel } from "@/components/home/ride-panel";
import { HomeRoadmap } from "@/components/home/roadmap";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { buildPageMetadata } from "@/lib/seo";
import { defaultDescription } from "@/lib/site-config";
import { homePageJsonLdGraph } from "@/lib/structured-data";

export const metadata = buildPageMetadata({
  title: "INAZU — Home for Bike & Car Enthusiasts",
  description: defaultDescription,
  path: "/",
  ogImageAlt: "INAZU for bike and car enthusiasts",
});

export default function Home() {
  return (
    <main className="section-shell" aria-label="INAZU homepage">
      <JsonLd data={homePageJsonLdGraph()} />
      <HeroRoute />
      <div className="relative z-10">
      <SiteHeader />
      <HomeHero />
      <HomeFeatures />
      <HomeRidePanel />
      <HomeRoadmap />
      <HomeDownload />
      <SiteFooter />
      </div>
    </main>
  );
}
