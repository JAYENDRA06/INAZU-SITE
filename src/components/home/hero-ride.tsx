"use client";

import { useEffect, useRef } from "react";
import { AppTour } from "./app-tour";
import { loadFigure, type HairlineWindow } from "./mode-figure";

/**
 * The hero's scroll sequence: while the hero is pinned, the kart rides the route as you scroll,
 * the ride's stats join one by one, then the real app takes the stage and the page moves on.
 * Mirrors the `.hero` scrub rules in globals.css; without them (reduced motion, short screens,
 * no script) the hero is the app tour alone, as before.
 */
const SCRUB =
  "(scripting: enabled) and (prefers-reduced-motion: no-preference) and (min-width: 22rem) and (((pointer: fine) and (min-height: 37.5rem)) or ((pointer: coarse) and (min-device-height: 46rem) and (min-height: 30rem)))";

// The saved "Night ride" in the app's own screenshots (see ride-tour.tsx).
const KM = 9.13, SECONDS = 23 * 60 + 40, TOP = "89.9";
const RIDE = [0.04, 0.66], SWAP = [0.7, 0.86]; // slices of the pinned scroll

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const slice = (p: number, [a, b]: number[]) => clamp((p - a) / (b - a));
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

export function HeroRide() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const statRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current, stage = stageRef.current;
    const hero = root?.closest<HTMLElement>(".hero");
    const pin = root?.closest<HTMLElement>(".hero__pin");
    if (!root || !stage || !hero || !pin) return;

    const w = window as HairlineWindow;
    const scrub = window.matchMedia(SCRUB);
    let seek: ((s: number, jump?: boolean) => void) | undefined;
    let destroy: (() => void) | undefined;
    let cancelled = false, frame = 0, ride = 0;

    const update = () => {
      frame = 0;
      if (!scrub.matches) return;
      const top = parseFloat(getComputedStyle(pin).top) || 0;
      const travel = hero.offsetHeight - pin.offsetHeight;
      const p = travel > 0 ? clamp((top - hero.getBoundingClientRect().top) / travel) : 1;
      ride = slice(p, RIDE);
      const swap = slice(p, SWAP);

      hero.style.setProperty("--swap", swap.toFixed(3));
      hero.dataset.beat = swap > 0 ? "app" : "ride";
      seek?.(ride);

      const [dist, time, speed] = statRefs.current;
      const on = [ride > 0.02, ride > 0.34, ride > 0.98];
      [dist, time, speed].forEach((el, i) => el?.toggleAttribute("data-on", on[i]));
      dist!.querySelector("dd")!.textContent = `${(KM * ride).toFixed(2)} km`;
      time!.querySelector("dd")!.textContent = clock(on[1] ? SECONDS * ride : 0);
      speed!.querySelector("dd")!.textContent = `${on[2] ? TOP : "0.0"} km/h`;
    };
    const onScroll = () => { frame ||= requestAnimationFrame(update); };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Follows the CSS when it changes mid-visit (rotation, reduced motion), so the stage is never left empty.
    let asked = false;
    const load = () => {
      update();
      if (asked || !scrub.matches) return;
      asked = true;
      loadFigure(w, "route")
        .then((fig) => {
          if (cancelled || !w.HL) return;
          w.HL.inject(document);
          stage.setAttribute("data-hairline", fig.name);
          const svg = w.HL.mk("svg", { viewBox: "16 62 368 204", "aria-hidden": "true" }, stage);
          const handle = fig.mount({ stage, svg, read: { textContent: "" } }, 1); // hint 1: the whole road ahead, dashed
          destroy = handle.destroy;
          seek = handle.seek;
          seek?.(ride, true);
        })
        .catch(() => {}); // the stats still play; the stage stays empty
    };
    load();
    scrub.addEventListener("change", load);

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      scrub.removeEventListener("change", load);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      destroy?.();
      stage.replaceChildren();
    };
  }, []);

  return (
    <div ref={rootRef} className="ride">
      <figure className="ride__figure">
        <div
          ref={stageRef}
          className="ride__stage"
          role="img"
          aria-label="Diagram of a ride being recorded: a kart rides a winding road and the route behind it is drawn as you scroll"
        />
        <dl className="ride__stats">
          {["Distance", "Moving time", "Top speed"].map((label, i) => (
            <div key={label} ref={(el) => { statRefs.current[i] = el; }}>
              <dt>{label}</dt>
              <dd className="num">{["0.00 km", "0:00", "0.0 km/h"][i]}</dd>
            </div>
          ))}
        </dl>
      </figure>
      <AppTour />
    </div>
  );
}
