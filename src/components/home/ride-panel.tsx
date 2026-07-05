"use client";

import { useEffect, useState } from "react";
import { Clock, MapPin, Pause, Radio, Timer } from "lucide-react";
import { RideDemoVideo } from "./ride-demo-video";

const sessionPoints = [
  { icon: Radio, label: "Live map", detail: "Route updates as you move" },
  { icon: Pause, label: "Pause & resume", detail: "Stop without ending the session" },
  { icon: Clock, label: "Background GPS", detail: "Keeps recording when screen is off" },
];

export function HomeRidePanel() {
  const [stats, setStats] = useState({ distance: 7.9, speed: 20, time: 24 });

  useEffect(() => {
    const id = setInterval(() => {
      setStats((prev) => ({
        distance: prev.distance >= 24.6 ? 7.9 : Math.round((prev.distance + 0.15) * 10) / 10,
        speed: prev.speed >= 58 ? 20 : Math.round(prev.speed + 0.8),
        time: prev.time >= 48 ? 24 : prev.time + 1,
      }));
    }, 900);
    return () => clearInterval(id);
  }, []);

  const speedArc = Math.min(stats.speed / 72, 1);

  return (
    <section className="border-t border-(--border-soft) py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-(--accent)">While you ride</p>
            <h2 className="mt-3 font-display text-2xl font-bold text-(--text-strong) sm:text-3xl">
              The ride screen
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-(--text-muted)">
              Map, stats, and controls on one screen — exactly what you see in the app.
            </p>

            <ul className="mt-8 space-y-3">
              {sessionPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <li
                    key={point.label}
                    className="flex gap-3 rounded-xl border border-(--border-soft) bg-(--surface) px-4 py-3"
                  >
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-(--accent)" aria-hidden />
                    <div>
                      <p className="text-sm font-semibold text-(--text-strong)">{point.label}</p>
                      <p className="text-xs text-(--text-muted)">{point.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: MapPin, label: "Distance", value: `${stats.distance.toFixed(1)} km` },
                { icon: Timer, label: "Time", value: `${stats.time} min` },
                { icon: Radio, label: "Speed", value: `${stats.speed} km/h` },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="rounded-xl border border-(--border-soft) bg-(--surface-soft) p-3">
                    <Icon className="h-3.5 w-3.5 text-(--accent)" aria-hidden />
                    <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-wider text-(--text-muted)">
                      {row.label}
                    </p>
                    <p className="mt-1 font-display text-lg font-bold tabular-nums text-(--text-strong)">{row.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-(--surface-soft)">
              <div
                className="h-full rounded-full bg-(--accent) transition-[width] duration-700 ease-out"
                style={{ width: `${speedArc * 100}%`, opacity: 0.55 }}
              />
            </div>
          </div>

          <RideDemoVideo />
        </div>
      </div>
    </section>
  );
}
