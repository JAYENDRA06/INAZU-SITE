"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { APP_SCREENS } from "@/lib/home-videos";

const steps = [
  {
    title: "Live on the map",
    body: "Route, speed and distance as you move. Keeps recording with the phone locked.",
    src: APP_SCREENS.liveRide,
    alt: "INAZU ride screen mid ride: the map with GPS acquired, distance and current speed, and Finish and Resume buttons",
  },
  {
    title: "Every ride, saved",
    body: "Route, moving time, average and top speed, saved to your history.",
    src: APP_SCREENS.rideDetail,
    alt: "A saved INAZU ride called Night ride: 9.13 km, 23 min 40 s moving, 23.2 km/h average, 89.9 km/h top speed, its route on the map",
  },
  {
    title: "Read it back",
    body: "A speed chart by distance or time, with your notes and photos.",
    src: APP_SCREENS.speedChart,
    alt: "The same ride's performance panel and speed chart in INAZU",
  },
];

export function HomeRideTour() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="ride" className="sec" aria-labelledby="ride-title">
      <div className="container pinned">
        <div className="pinned__media">
          <div className="pinned__stack">
            {steps.map((step, i) => (
              <div key={step.src} className={`shot${i === active ? " is-on" : ""}`}>
                <Image src={step.src} alt={step.alt} width={384} height={832} sizes="320px" />
              </div>
            ))}
          </div>
        </div>

        <div>
        <div className="pinned__intro" data-step={0} ref={(el) => { refs.current[0] = el; }}>
          <h2 id="ride-title">One ride, start to finish</h2>
          <p>The real screens, as the app shows them.</p>
        </div>
        <ol className="pinned__steps">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className={`pinned__step${i === active ? " is-on" : ""}`}
              data-step={i}
              ref={(el) => { refs.current[i + 1] = el; }}
            >
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <div className="pinned__inline shot">
                <Image src={step.src} alt={step.alt} width={384} height={832} sizes="(max-width: 960px) 80vw, 1px" />
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
