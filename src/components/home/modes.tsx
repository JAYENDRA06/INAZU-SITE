"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { rideModeStories, type RideModeId } from "@/lib/features";
import { ModeFigure, type FigureName } from "./mode-figure";

const FIGURES: Record<RideModeId, { name: FigureName; label: string }> = {
  free: {
    name: "route",
    label: "Diagram of Standard mode: a kart rides a winding road on a map and the route behind it is drawn as it goes. Move the pointer over it to ride.",
  },
  sprint: {
    name: "sprint",
    label: "Diagram of Sprint mode: you and a friend's ghost race down a straight to a finish flag, which lights when you reach it. Move the pointer along the road to race.",
  },
  lap: {
    name: "gate",
    label: "Diagram of Circuit mode: karts on an oval track pass under a start and finish gate, which lights each time a lap is counted. Move the pointer over it to drive.",
  },
};

export function HomeModes() {
  const [active, setActive] = useState<RideModeId>("free");
  const [chosen, setChosen] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const story = rideModeStories.find((m) => m.id === active)!;
  const fig = FIGURES[active];

  const pick = (id: RideModeId) => {
    setActive(id);
    setChosen(true);
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const step = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + rideModeStories.length) % rideModeStories.length;
    tabs.current[next]?.focus();
    pick(rideModeStories[next].id);
  };

  return (
    <section id="modes" className="sec" aria-labelledby="modes-title">
      <div className="container modes">
        <div className="modes__side">
          <h2 id="modes-title">Three ways to ride</h2>
          <div className="modes__list" role="tablist" aria-label="Ride modes" aria-orientation="vertical">
            {rideModeStories.map((mode, i) => {
              const selected = mode.id === active;
              return (
                <button
                  key={mode.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`mode-tab-${mode.id}`}
                  aria-selected={selected}
                  aria-controls="mode-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => pick(mode.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className="mode-card"
                >
                  <span className="mode-card__name">{mode.label}</span>
                  <span className="mode-card__hook">{mode.hook}</span>
                  <span className="mode-card__metric">Records {mode.metric.toLowerCase()}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="modes__panel" role="tabpanel" id="mode-panel" aria-labelledby={`mode-tab-${active}`}>
          <ModeFigure key={fig.name} name={fig.name} label={fig.label} autoLap={chosen} />
          <div className="modes__copy">
            <p>{story.body}</p>
            <p>
              More on the <Link href="/ride-modes">ride modes</Link> and the{" "}
              <Link href="/gps-lap-timer">GPS lap timer</Link>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
