"use client";

import { useState } from "react";

type BoardMetric = "distance" | "max_speed" | "total_time";

const METRICS: { id: BoardMetric; label: string; unit: string }[] = [
  { id: "distance", label: "Distance", unit: "Distance" },
  { id: "max_speed", label: "Top speed", unit: "Top speed" },
  { id: "total_time", label: "Total time", unit: "Time" },
];

const ROWS: Record<BoardMetric, { name: string; handle: string; score: string; highlight?: boolean }[]> = {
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
  const rows = ROWS[metric];
  const current = METRICS.find((m) => m.id === metric)!;

  return (
    <div id="leaderboards" className="board-card" role="region" aria-labelledby="lb-title">
      <h3 id="lb-title">Rivalries you can feel</h3>
      <p>
        Everyone, or just the people you follow.
      </p>
      <div className="seg" role="tablist" aria-label="Rank by">
        {METRICS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`lb-tab-${item.id}`}
            aria-selected={item.id === metric}
            aria-controls="lb-panel"
            onClick={() => setMetric(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <table className="lb" id="lb-panel" role="tabpanel" aria-labelledby={`lb-tab-${metric}`}>
        <caption>A sample group ride board.</caption>
        <thead>
          <tr>
            <th scope="col">Rank</th>
            <th scope="col">Rider</th>
            <th scope="col">{current.unit}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${metric}-${row.handle}`} className={row.highlight ? "is-you" : undefined}>
              <td className="figure">{index + 1}</td>
              <td>
                <span className="who">{row.name}</span>
                <span className="handle">{row.handle}</span>
              </td>
              <td className="figure">{row.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
