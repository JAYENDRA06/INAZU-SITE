"use client";

import { useState } from "react";
import { liveFeatures, plannedFeatures } from "@/lib/features";

export function HomeRoadmap() {
  const [tab, setTab] = useState<"live" | "next">("live");
  const items = tab === "live" ? liveFeatures : plannedFeatures;

  return (
    <section id="roadmap" className="scroll-mt-20 border-t border-(--border-soft) py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold text-(--text-strong)">Roadmap</h2>
          <div className="flex gap-1 rounded-full border border-(--border-soft) p-1">
            {(["live", "next"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  tab === key
                    ? "bg-(--accent) text-(--accent-ink)"
                    : "text-(--text-muted) hover:text-(--text-strong)"
                }`}
              >
                {key === "live" ? "Live" : "Soon"}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap gap-2">
          {items.map((item) => (
            <li
              key={item.key}
              className="rounded-full border border-(--border-soft) px-4 py-2 text-sm text-(--text-strong)"
            >
              {item.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
