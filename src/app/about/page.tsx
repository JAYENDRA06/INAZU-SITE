import type { Metadata } from "next";
import Link from "next/link";

import { DownloadCta, ContentPageShell } from "@/components/content-page";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildPageMetadata } from "@/lib/seo";
import { contactEmail, siteName } from "@/lib/site-config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

const description =
  "Why INAZU exists: a GPS ride tracker for bikes and cars, with race modes, crews, and leaderboards. Free on iPhone and Android.";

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
    body: "Most ride apps are fitness trackers. They count calories and training load. INAZU is for the other side of riding: a night out with friends, a go-kart session, racing to the same spot on the map.",
  },
  {
    title: "Modes that feel like games",
    body: "Standard records any ride. Sprint puts a finish pin on the map and times you to it. Circuit times every lap through a gate you draw, which is what makes go-kart nights and track days fun.",
  },
  {
    title: "Crews keep it personal",
    body: "Invite your friends, post a group ride, ride together, then keep the photos and the leaderboard from that night. The rivalry stays with people you know.",
  },
  {
    title: "What we believe",
    body: "Location is used only while you ride. Modes should make sense without a manual. Nothing is shared unless you share it. And it is made by someone who rides.",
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
          title="Built by a rider, for riders"
          description="INAZU is a GPS ride tracker for bikes and cars, with race modes, crews, and leaderboards."
          titleAs="h1"
        />

        <DownloadCta className="mt-8" />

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
