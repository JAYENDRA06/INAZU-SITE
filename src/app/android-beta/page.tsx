import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import { ContentPageShell } from "@/components/content-page";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildPageMetadata } from "@/lib/seo";
import {
  androidBetaGroupUrl,
  androidBetaTestingUrl,
  playStoreUrl,
  supportEmail,
} from "@/lib/site-config";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Join the Android Beta",
  description:
    "INAZU is in closed Android testing. Join the INAZU Testers Google Group, become a Play tester, and install the beta on your phone.",
  path: "/android-beta",
  keywords: [
    "inazu android beta",
    "inazu android testing",
    "inazu play store beta",
    "inazu closed testing",
    "join inazu beta",
  ],
});

const steps = [
  {
    title: "Join the Google Group",
    body: (
      <>
        Open{" "}
        <a
          href={androidBetaGroupUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-(--accent) underline-offset-2 hover:underline"
        >
          INAZU Testers
        </a>{" "}
        and tap <strong className="text-(--text-strong)">Join group</strong>. Sign in with Google if
        prompted — the join button only appears when you&apos;re signed in.
      </>
    ),
  },
  {
    title: "Use the same Google account on your phone",
    body: (
      <>
        The Google account in the group must match the account on your Android device. Play beta
        access is tied to that account.
      </>
    ),
  },
  {
    title: "Become a Play tester",
    body: (
      <>
        On your Android phone, open the testing link and tap{" "}
        <strong className="text-(--text-strong)">Become a tester</strong> (or{" "}
        <strong className="text-(--text-strong)">Join the beta</strong>). Wait a few minutes, then
        install or update INAZU from Google Play.
      </>
    ),
  },
];

const troubleshooting = [
  "Same Google account in the group and on the phone",
  "Wait 15–30 minutes after joining the group before opening the testing link",
  "Open the testing link in Chrome on your phone",
];

export default function AndroidBetaPage() {
  return (
    <main
      className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-16 pt-15 sm:px-6 lg:px-8"
      aria-label="INAZU Android beta"
    >
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Android beta", path: "/android-beta" },
          ]),
          webPageJsonLd({
            path: "/android-beta",
            title: "Join the Android Beta — INAZU",
            description:
              "How to join the INAZU Android closed beta via Google Group and Play Console testing.",
          }),
        ]}
      />
      <SiteHeader />
      <ContentPageShell>
        <SectionHeading
          eyebrow="Closed testing"
          title="Join the INAZU Android beta"
          description="INAZU is live on iPhone and in closed testing on Android. Follow these steps to install the beta on your phone."
          titleAs="h1"
        />

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={androidBetaGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Open Google Group
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href={androidBetaTestingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            Play testing link
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <section className="mt-10 surface-card space-y-6 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-(--text-strong)">
            How to install
          </h2>
          <ol className="space-y-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-(--accent) font-mono text-sm font-bold text-(--accent-ink)">
                  {index + 1}
                </span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="font-semibold text-(--text-strong)">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-(--text-muted)">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="rounded-2xl border border-(--border-soft) bg-(--surface-soft) p-4 sm:p-5">
            <p className="text-sm font-semibold text-(--text-strong)">Links</p>
            <ul className="mt-3 space-y-2 text-sm leading-6 text-(--text-muted)">
              <li>
                Google Group:{" "}
                <a
                  href={androidBetaGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-(--accent) underline-offset-2 hover:underline"
                >
                  {androidBetaGroupUrl}
                </a>
              </li>
              <li>
                Become a tester (open on Android):{" "}
                <a
                  href={androidBetaTestingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-(--accent) underline-offset-2 hover:underline"
                >
                  {androidBetaTestingUrl}
                </a>
              </li>
              <li>
                Play Store page (after you&apos;re a tester):{" "}
                <a
                  href={playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="break-all font-medium text-(--accent) underline-offset-2 hover:underline"
                >
                  {playStoreUrl}
                </a>
              </li>
            </ul>
          </div>
        </section>

        <section className="mt-6 surface-card space-y-4 rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-(--text-strong)">Not working?</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-(--text-muted)">
            {troubleshooting.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="text-sm leading-7 text-(--text-muted)">
            Bug reports help a lot — include phone model, Android version, what you did, and a
            screenshot if possible. Email{" "}
            <a
              href={`mailto:${supportEmail}?subject=${encodeURIComponent("INAZU Android beta feedback")}`}
              className="font-semibold text-(--accent) underline-offset-2 hover:underline"
            >
              {supportEmail}
            </a>
            .
          </p>
        </section>

        <p className="mt-8 text-sm text-(--text-muted)">
          Prefer iPhone?{" "}
          <Link href="/#download" className="font-semibold text-(--accent) underline-offset-2 hover:underline">
            Download INAZU on the App Store
            <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
          </Link>
        </p>
      </ContentPageShell>
      <SiteFooter />
    </main>
  );
}
