import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DownloadCta, ContentPageShell, RelatedPages } from "@/components/content-page";
import { JsonLd } from "@/components/json-ld";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { getLandingPage, landingPageSlugs, landingPages } from "@/content/landing-pages";
import { buildPageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd, webPageJsonLd } from "@/lib/structured-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return landingPageSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};

  return buildPageMetadata({
    title: page.title,
    description: page.description,
    path: `/${page.slug}`,
    keywords: [...page.keywords],
    ogImageAlt: `${page.title} — INAZU`,
  });
}

export default async function LandingPage({ params }: PageProps) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();

  const relatedLinks = [
    ...page.relatedSlugs
      .map((relatedSlug) => landingPages[relatedSlug])
      .filter(Boolean)
      .map((related) => ({ label: related.title, href: `/${related.slug}` })),
    { label: "FAQ", href: "/faq" },
    { label: "Support", href: "/support" },
  ];

  return (
    <main
      className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-16 pt-15 sm:px-6 lg:px-8"
      aria-label={page.title}
    >
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: page.title, path: `/${page.slug}` },
          ]),
          webPageJsonLd({
            path: `/${page.slug}`,
            title: `${page.title} — INAZU`,
            description: page.description,
          }),
        ]}
      />
      <ContentPageShell>
        <SectionHeading
          eyebrow={page.eyebrow}
          title={page.title}
          description={page.intro}
          titleAs="h1"
        />

        <DownloadCta className="mt-8" />

        {page.image ? (
          <div
            className="shot mx-auto mt-12"
            style={{ width: "min(16rem, 100%)", aspectRatio: `${page.image.width} / ${page.image.height}` }}
          >
            <Image {...page.image} alt={page.image.alt} sizes="256px" />
          </div>
        ) : null}

        {page.comparison ? (
          <div className="mt-12 overflow-x-auto" role="region" aria-label="Comparison table" tabIndex={0}>
            <table className="w-full table-fixed border-collapse wrap-break-word text-left text-sm leading-6">
              <caption className="pb-4 text-left text-(--text-muted)">
                INAZU and {page.comparison.competitor}, checked against each app&apos;s public listing in December 2026.
              </caption>
              <thead>
                <tr className="border-b border-(--border-soft) text-(--text-strong)">
                  <th scope="col" className="py-3 pr-4">Feature</th>
                  <th scope="col" className="py-3 pr-4">INAZU</th>
                  <th scope="col" className="py-3">{page.comparison.competitor}</th>
                </tr>
              </thead>
              <tbody>
                {page.comparison.rows.map(([feature, inazu, other]) => (
                  <tr key={feature} className="border-b border-(--border-soft) align-top text-(--text-muted)">
                    <th scope="row" className="py-3 pr-4 font-medium text-(--text-strong)">{feature}</th>
                    <td className="py-3 pr-4">{inazu}</td>
                    <td className="py-3">{other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}

        <div className="mt-12 space-y-8">
          {page.sections.map((section) => (
            <section key={section.title} className="surface-card space-y-4 rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-(--text-strong) sm:text-2xl">{section.title}</h2>
              <p className="leading-7 text-(--text-muted)">{section.body}</p>
              {section.bullets ? (
                <ul className="list-disc space-y-2 pl-6 text-sm leading-7 text-(--text-muted)">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {section.link ? (
                <Link
                  href={section.link.href}
                  className="inline-block text-(--accent-line) underline-offset-2 hover:underline"
                >
                  {section.link.label}
                </Link>
              ) : null}
            </section>
          ))}
        </div>

        <section className="mt-12 surface-card rounded-3xl p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-(--text-strong)">Download INAZU</h2>
          <p className="mt-3 leading-7 text-(--text-muted)">
            Free on iPhone and Android. Track your rides, save recaps, and build your garage.
          </p>
          <DownloadCta className="mt-6" />
        </section>

        <RelatedPages links={relatedLinks} />

        <p className="mt-8 text-sm text-(--text-muted)">
          Questions? See the{" "}
          <Link href="/faq" className="text-(--accent-line) underline-offset-2 hover:underline">
            FAQ
          </Link>{" "}
          or{" "}
          <Link href="/support" className="text-(--accent-line) underline-offset-2 hover:underline">
            contact support
          </Link>
          .
        </p>
      </ContentPageShell>
      <SiteFooter />
    </main>
  );
}
