import type { Metadata } from "next";
import Link from "next/link";

import { AppStoreCta, ContentPageShell } from "@/components/content-page";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildPageMetadata } from "@/lib/seo";
import { contactEmail, siteName } from "@/lib/site-config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

const description =
  "INAZU is a ride companion for bike and car enthusiasts — GPS tracking, Standard / Sprint / Circuit modes, crews, group rides, and leaderboards built for real roads.";

export const metadata: Metadata = buildPageMetadata({
  title: "About",
  description,
  path: "/about",
  keywords: [
    "about inazu",
    "inazu app story",
    "inazu founder",
    "ride companion app",
    "gps ride modes",
  ],
  ogImageAlt: "About INAZU",
});

const chapters = [
  {
    title: "Built for people who actually ride",
    body: "INAZU started as a personal itch: most ride apps felt like fitness counters. Fine for calories. Less fine when you care about the night with your friends, a go-kart session, or racing to the same finish on a real map.",
  },
  {
    title: "Modes that feel like games",
    body: "Standard is open-world tracking when you just want the road. Sprint drops a finish and turns the map into a race. Circuit lets you draw a gate and time every lap — the same idea that makes go-kart nights and track days addictive.",
  },
  {
    title: "Crews keep it personal",
    body: "Invite your circle, post a group ride, ride together, then keep the photos and the board for that night. Rivalries stay with the people you actually show up with — not a faceless global list.",
  },
  {
    title: "What we believe",
    body: "GPS should stay honest. Modes should be easy to understand. Sharing should be optional. And the product should feel like it was made by someone who rides — because it was.",
  },
];

export default function AboutPage() {
  return (
    <main
      className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-16 pt-15 sm:px-6 lg:px-8"
      aria-label={`About ${siteName}`}
    >
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          webPageJsonLd({
            path: "/about",
            title: `About — ${siteName}`,
            description,
          }),
        ]}
      />
      <SiteHeader />
      <ContentPageShell>
        <SectionHeading
          eyebrow="About"
          title="A ride companion for real asphalt"
          description="INAZU is GPS ride tracking with modes, crews, and boards — made for bikes, cars, and the nights you want to remember."
          titleAs="h1"
        />

        <AppStoreCta className="mt-8" />

        <div className="mt-12 space-y-8">
          {chapters.map((chapter) => (
            <section key={chapter.title} className="surface-card space-y-4 rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-(--text-strong) sm:text-2xl">
                {chapter.title}
              </h2>
              <p className="leading-7 text-(--text-muted)">{chapter.body}</p>
            </section>
          ))}
        </div>

        <section className="mt-12 surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-(--text-strong)">Talk to us</h2>
          <p className="mt-3 leading-7 text-(--text-muted)">
            Questions, ideas, or crew stories — write{" "}
            <a
              href={`mailto:${contactEmail}`}
              className="text-(--accent) underline-offset-2 hover:underline"
            >
              {contactEmail}
            </a>
            . Or check the{" "}
            <Link href="/faq" className="text-(--accent) underline-offset-2 hover:underline">
              FAQ
            </Link>{" "}
            and{" "}
            <Link href="/support" className="text-(--accent) underline-offset-2 hover:underline">
              support
            </Link>{" "}
            pages.
          </p>
        </section>
      </ContentPageShell>
      <SiteFooter />
    </main>
  );
}
