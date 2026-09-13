import Link from "next/link";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buildCrewJoinWebUrl } from "@/lib/crew-links";
import { appStoreUrl, playStoreUrl, siteName } from "@/lib/site-config";

type Props = {
  tag?: string;
  password?: string;
};

export function CrewLinkFallback({ tag, password }: Props) {
  const joinUrl = buildCrewJoinWebUrl(tag ?? "", password);
  const label = tag?.trim() ? tag.trim().toUpperCase() : "Crew invite";

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[70vh] w-full max-w-3xl flex-col items-center px-6 pb-16 pt-24 text-center sm:pt-28">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--text-muted)">
          {siteName} crew
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-(--text-strong)">
          {label}
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-(--text-muted)">
          Open this invite in the INAZU app to join the crew, see group rides, and race the
          leaderboard with your people.
        </p>

        <div className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary justify-center"
          >
            Download on the App Store
          </a>
          <a
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost justify-center"
          >
            Get it on Google Play
          </a>
        </div>

        <p className="mt-8 max-w-lg text-xs text-(--text-muted)">
          Already have INAZU installed?{" "}
          <Link href={joinUrl} className="underline underline-offset-4">
            Open this invite link
          </Link>{" "}
          again to jump into the app.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
