import { liveFeatures } from "@/lib/features";

export function HomeFeatures() {
  return (
    <section id="features" className="scroll-mt-20 border-t border-(--border-soft) py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.35fr)_1fr] lg:gap-20 lg:px-8">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-bold text-(--text-strong) sm:text-4xl">Features</h2>
          <p className="mt-3 text-sm text-(--text-muted)">All live in the app today.</p>
        </div>

        <ul className="divide-y divide-(--border-soft)">
          {liveFeatures.map((feature) => {
            const Icon = feature.icon;
            return (
              <li key={feature.key} className="group flex gap-5 py-8 first:pt-0 last:pb-0 sm:gap-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-(--border-soft) text-(--accent) transition group-hover:border-(--accent)">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 pt-1">
                  <h3 className="font-display text-lg font-bold text-(--text-strong)">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-(--text-muted)">{feature.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
