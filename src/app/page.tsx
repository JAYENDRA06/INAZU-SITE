import { JsonLd } from "@/components/json-ld";
import { HomeCrews } from "@/components/home/crews";
import { HomeDownload } from "@/components/home/download";
import { HomeFeatures } from "@/components/home/features";
import { HomeHero } from "@/components/home/hero";
import { HomeModes } from "@/components/home/modes";
import { HomeRideTour } from "@/components/home/ride-tour";
import { SiteFooter } from "@/components/site-footer";
import { buildPageMetadata } from "@/lib/seo";
import { defaultDescription, homeTitle } from "@/lib/site-config";
import { homePageJsonLdGraph } from "@/lib/structured-data";

export const metadata = buildPageMetadata({
  title: homeTitle,
  description: defaultDescription,
  path: "/",
  ogImageAlt: "INAZU, the GPS ride tracker for motorcycles, bicycles and cars",
});

export default function Home() {
  return (
    <>
      <main className="home">
        <JsonLd data={homePageJsonLdGraph()} />
        <HomeHero />
        <HomeModes />
        <HomeRideTour />
        <HomeCrews />
        <HomeFeatures />
        <HomeDownload />
      </main>
      <SiteFooter />
    </>
  );
}
