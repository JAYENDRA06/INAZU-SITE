import Link from "next/link";
import { androidBetaPagePath, appStoreUrl } from "@/lib/site-config";

export function HomeDownload() {
  return (
    <section id="download" className="scroll-mt-20 border-t border-(--border-soft) py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-(--text-strong) sm:text-5xl">Get INAZU</h2>
        <p className="mx-auto mt-3 max-w-xs text-sm text-(--text-muted)">Free on iPhone. Android beta open.</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a href={appStoreUrl} target="_blank" rel="noopener noreferrer" className="btn-primary min-w-44">
            App Store
          </a>
          <Link href={androidBetaPagePath} className="btn-ghost min-w-44">
            Android beta
          </Link>
        </div>
      </div>
    </section>
  );
}
