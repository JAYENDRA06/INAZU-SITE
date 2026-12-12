"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/**
 * Hosts a Hairline figure from public/hairline (built from design/hairline by sync.mjs).
 * The kernel and each figure load once per page; their definitions are cached on window
 * so switching modes or navigating back only re-mounts.
 */
export type FigureName = "route" | "sprint" | "gate";

export type Figure = {
  name: string;
  range: [number, number, number];
  tour: ([number, number] | null)[] | null;
  mount: (ctx: { stage: HTMLElement; svg: SVGElement; read: { textContent: string } }, value: number) => { destroy: () => void; seek?: (s: number, jump?: boolean) => void };
};
export type Kernel = {
  inject: (root: Document) => void;
  mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGElement;
  tour: (stage: HTMLElement, stops: Figure["tour"]) => { stop: () => void };
};
export type HairlineWindow = Window & {
  HL?: Kernel;
  hairline?: (f: Figure) => void;
  __inazuFigures?: Record<string, Promise<Figure>>;
  __inazuKernel?: Promise<void>;
};

const waiting: Record<string, (f: Figure) => void> = {};

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`could not load ${src}`));
    document.head.appendChild(s);
  });
}

export function loadFigure(w: HairlineWindow, name: FigureName): Promise<Figure> {
  w.hairline ??= (fig) => waiting[fig.name]?.(fig);
  w.__inazuKernel ??= loadScript("/hairline/kernel.js");
  w.__inazuFigures ??= {};
  w.__inazuFigures[name] ??= new Promise<Figure>((resolve, reject) => {
    waiting[name] = resolve;
    w.__inazuKernel!.then(() => loadScript(`/hairline/${name}.js`)).catch(reject);
  });
  return w.__inazuFigures[name];
}

type Props = { name: FigureName; label: string; autoLap?: boolean };

export function ModeFigure({ name, label, autoLap = false }: Props) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [read, setRead] = useState("rest");
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const lap = useRef<{ stop: () => void } | null>(null);
  const figure = useRef<Figure | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const w = window as HairlineWindow;
    let handle: { destroy: () => void } | null = null;
    let cancelled = false;
    let seen: IntersectionObserver | null = null;

    const startLap = (HL: Kernel, fig: Figure) => {
      lap.current = HL.tour(stage, fig.tour);
      setPlaying(true);
    };

    loadFigure(w, name)
      .then((fig) => {
        if (cancelled || !w.HL) return;
        const HL = w.HL;
        figure.current = fig;
        HL.inject(document);
        stage.setAttribute("data-hairline", fig.name);
        const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
        const readOut = {
          get textContent() { return ""; },
          set textContent(v: string) { setRead(v); },
        };
        handle = fig.mount({ stage, svg, read: readOut }, fig.range[1]);
        setReady(true);

        // A lap for people who never bring a pointer (phones), unless they asked for less motion.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (autoLap) startLap(HL, fig);
        else {
          seen = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            seen?.disconnect();
            startLap(HL, fig);
          }, { threshold: 0.5 });
          seen.observe(stage);
        }
      })
      .catch(() => setRead("unavailable"));

    return () => {
      cancelled = true;
      seen?.disconnect();
      lap.current?.stop();
      lap.current = null;
      handle?.destroy();
      stage.replaceChildren();
      setReady(false);
      setPlaying(false);
      setRead("rest");
    };
  }, [name, autoLap]);

  const toggleLap = () => {
    const w = window as HairlineWindow;
    const stage = stageRef.current;
    if (lap.current) {
      lap.current.stop();
      lap.current = null;
      setPlaying(false);
    } else if (w.HL && stage && figure.current) {
      lap.current = w.HL.tour(stage, figure.current.tour);
      setPlaying(true);
    }
  };

  return (
    <figure className="figure-host" style={{ margin: 0 }}>
      <div ref={stageRef} className="figure-host__stage" role="img" aria-label={label} />
      <div className="figure-host__bar">
        <figcaption className="figure-host__read" aria-live="polite">
          {read}
        </figcaption>
        <button type="button" className="loop-toggle" onClick={toggleLap} disabled={!ready} aria-pressed={playing}>
          {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
          {playing ? "Stop the lap" : "Run a lap"}
        </button>
      </div>
    </figure>
  );
}
