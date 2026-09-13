"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type BoardMetric = "distance" | "max_speed" | "total_time";

const METRICS: { id: BoardMetric; label: string }[] = [
  { id: "distance", label: "Distance" },
  { id: "max_speed", label: "Top speed" },
  { id: "total_time", label: "Total time" },
];

const ROWS: Record<
  BoardMetric,
  { name: string; handle: string; score: string; highlight?: boolean }[]
> = {
  distance: [
    { name: "Aanya", handle: "@aanya", score: "84.2 km" },
    { name: "You", handle: "@you", score: "71.6 km", highlight: true },
    { name: "Rishi", handle: "@rishi", score: "63.1 km" },
    { name: "Neel", handle: "@neel", score: "58.4 km" },
  ],
  max_speed: [
    { name: "Rishi", handle: "@rishi", score: "178 km/h" },
    { name: "You", handle: "@you", score: "164 km/h", highlight: true },
    { name: "Aanya", handle: "@aanya", score: "151 km/h" },
    { name: "Neel", handle: "@neel", score: "142 km/h" },
  ],
  total_time: [
    { name: "You", handle: "@you", score: "4:12", highlight: true },
    { name: "Neel", handle: "@neel", score: "4:19" },
    { name: "Aanya", handle: "@aanya", score: "4:27" },
    { name: "Rishi", handle: "@rishi", score: "4:41" },
  ],
};

export function HomeLeaderboardPreview() {
  const [metric, setMetric] = useState<BoardMetric>("max_speed");
  const rows = useMemo(() => ROWS[metric], [metric]);

  return (
    <section id="leaderboards" className="scroll-mt-20 border-t border-(--border-soft) py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.95fr)_1.05fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">Leaderboards</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-(--text-strong) sm:text-4xl">
            Rivalries you can feel
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-(--text-muted) sm:text-base">
            Global and following boards for the long game. Inside a group ride, the board switches to
            the metric that matches the mode — distance, top speed, or total time — so a circuit night
            doesn’t get ranked like a touring day.
          </p>
        </div>

        <div className="rounded-3xl border border-(--border-soft) bg-(--surface) p-5 sm:p-6">
          <div className="flex gap-1 border-b border-(--border-soft) pb-3">
            {METRICS.map((item) => {
              const selected = item.id === metric;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMetric(item.id)}
                  className={`relative px-3 py-2 text-sm font-semibold transition ${
                    selected ? "text-(--text-strong)" : "text-(--text-muted) hover:text-(--text-strong)"
                  }`}
                >
                  {item.label}
                  {selected ? (
                    <motion.span
                      layoutId="lb-underline"
                      className="absolute inset-x-2 -bottom-3 h-0.5 bg-(--accent)"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.ol
              key={metric}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="mt-5 space-y-2"
            >
              {rows.map((row, index) => (
                <li
                  key={`${metric}-${row.handle}`}
                  className={`flex items-center justify-between rounded-2xl px-4 py-3 ${
                    row.highlight
                      ? "bg-(--accent-glow) ring-1 ring-(--accent)"
                      : "bg-(--surface-soft)"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-(--text-muted)">#{index + 1}</span>
                    <div>
                      <p className="text-sm font-semibold text-(--text-strong)">{row.name}</p>
                      <p className="text-xs text-(--text-muted)">{row.handle}</p>
                    </div>
                  </div>
                  <p className="font-mono text-sm text-(--text-strong)">{row.score}</p>
                </li>
              ))}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
