import Link from "next/link";

import { appStoreUrl, playStoreUrl } from "@/lib/site-config";

type DownloadCtaProps = {
  className?: string;
  note?: string;
};

export function DownloadCta({
  className = "",
  note = "Free. iOS 15.1 or later, Android 7.0 or later.",
}: DownloadCtaProps) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex flex-wrap gap-3">
        <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-primary w-fit">
          Download on the App Store
        </a>
        <a href={playStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost w-fit">
          Get it on Google Play
        </a>
      </div>
      {note ? <p className="text-sm text-(--text-muted)">{note}</p> : null}
    </div>
  );
}

type ContentPageShellProps = {
  children: React.ReactNode;
};

export function ContentPageShell({ children }: ContentPageShellProps) {
  return (
    <div className="mx-auto mt-12 w-full max-w-3xl pb-16">
      {children}
    </div>
  );
}

type FaqListProps = {
  items: { question: string; answer: string }[];
};

export function FaqList({ items }: FaqListProps) {
  return (
    <div className="mt-8">
      {items.map((item) => (
        <details
          key={item.question}
          className="group border-t border-(--border-soft) py-5 last:border-b"
        >
          <summary className="cursor-pointer list-none font-semibold text-(--text-strong) marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="flex items-start justify-between gap-4">
              {item.question}
              <span className="mt-0.5 shrink-0 text-(--text-muted) transition group-open:rotate-45">+</span>
            </span>
          </summary>
          <p className="mt-3 max-w-[65ch] leading-7 text-(--text-muted)">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

type RelatedPagesProps = {
  links: { label: string; href: string }[];
};

export function RelatedPages({ links }: RelatedPagesProps) {
  if (links.length === 0) return null;

  return (
    <section className="mt-12 border-t border-(--border-soft) pt-8">
      <h2 className="font-display text-xl font-bold text-(--text-strong)">Related</h2>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block rounded-xl bg-(--surface) px-4 py-3 font-medium text-(--text-strong) transition-colors hover:text-(--accent-line)"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
