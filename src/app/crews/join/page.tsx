import type { Metadata } from "next";

import { CrewAppHandoff } from "@/components/crew-app-handoff";
import { CrewLinkFallback } from "@/components/crew-link-fallback";
import { buildPageMetadata } from "@/lib/seo";
import { siteName } from "@/lib/site-config";

type PageProps = {
  searchParams: Promise<{ tag?: string; p?: string; password?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const params = await searchParams;
  const tag = params.tag?.trim();

  return buildPageMetadata({
    title: tag ? `Join ${tag.toUpperCase()}` : "Join a crew",
    description: `Open this ${siteName} crew invite in the app to join group rides, sprint and circuit sessions, and crew leaderboards.`,
    path: "/crews/join",
    noIndex: true,
  });
}

export default async function CrewJoinPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const tag = params.tag?.trim() || undefined;
  const password = params.p?.trim() || params.password?.trim() || undefined;

  return (
    <>
      <CrewAppHandoff tag={tag} password={password} />
      <CrewLinkFallback tag={tag} password={password} />
    </>
  );
}
