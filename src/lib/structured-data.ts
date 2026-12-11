import { appStoreUrl, contactEmail, playStoreUrl, defaultDescription, homeTitle, siteName, siteTagline, siteUrl } from "@/lib/site-config";
import { APP_SCREENS, APP_TOUR_POSTER, APP_TOUR_VIDEO } from "@/lib/home-videos";
import { absoluteUrl } from "@/lib/seo";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/logo.svg`,
    description: defaultDescription,
    email: contactEmail,
    sameAs: [appStoreUrl, playStoreUrl],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: contactEmail,
        contactType: "customer support",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: siteName,
    alternateName: ["Inazu", "INAZU app", "inazu.app"],
    url: siteUrl,
    description: defaultDescription,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en-US",
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["SoftwareApplication", "MobileApplication"],
    "@id": `${siteUrl}/#software`,
    name: siteName,
    alternateName: siteTagline,
    applicationCategory: "SportsApplication",
    applicationSubCategory: "Ride Tracking",
    operatingSystem: "iOS 15.1+, Android 7.0+",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
    },
    downloadUrl: [appStoreUrl, playStoreUrl],
    installUrl: [appStoreUrl, playStoreUrl],
    description: defaultDescription,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image`,
    screenshot: Object.values(APP_SCREENS).map((path) => `${siteUrl}${path}`),
    featureList: [
      "GPS ride tracking with live stats and route on the map",
      "Sprint mode: race the clock to a finish pin",
      "Circuit mode: GPS lap timing on a gate you draw",
      "Crews, group rides, and per-ride leaderboards",
      "Saved ride recaps with path and session stats",
      "Garage-linked vehicle and profile statistics",
      "Weekly and monthly progress views",
      "Speed charts and ride notes",
      "Activity photos and Memories on profile",
      "Activity sharing with cards, links, WhatsApp, and Instagram Stories",
      "Profile sharing and following other riders",
    ],
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function webPageJsonLd({
  path,
  title,
  description,
}: {
  path: string;
  title: string;
  description: string;
}) {
  const url = absoluteUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": `${siteUrl}/#website` },
    about: { "@id": `${siteUrl}/#software` },
    inLanguage: "en-US",
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** The homepage's app tour, so it can show as a video result. */
export function appTourVideoJsonLd() {
  return {
    "@type": "VideoObject",
    "@id": `${siteUrl}/#app-tour`,
    name: "INAZU app tour",
    description:
      "A 31 second walkthrough of the INAZU app: the home screen and ride modes, leaderboards, crews, your stats, and a saved ride with its route and speed chart.",
    thumbnailUrl: [`${siteUrl}${APP_TOUR_POSTER}`],
    contentUrl: `${siteUrl}${APP_TOUR_VIDEO}`,
    uploadDate: "2026-12-08",
    duration: "PT31S",
    isFamilyFriendly: true,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function homePageJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationJsonLd(),
      webSiteJsonLd(),
      softwareApplicationJsonLd(),
      appTourVideoJsonLd(),
      { ...webPageJsonLd({ path: "/", title: homeTitle, description: defaultDescription }), primaryImageOfPage: `${siteUrl}${APP_TOUR_POSTER}`, video: { "@id": `${siteUrl}/#app-tour` } },
    ].map((node: Record<string, unknown>) => ({ ...node, "@context": undefined })),
  };
}
