"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { rideModeStories, type RideModeId } from "@/lib/features";

const STANDARD_PATH =
  "M28 148 C 78 48, 118 36, 168 88 S 238 168, 288 98 S 332 52, 348 78";
const SPRINT_PATH = "M40 110 L 300 110";
/** Full oval matching ellipse cx=180 cy=100 rx=118 ry=64, start at top (gate). */
const CIRCUIT_PATH =
  "M180 36 A118 64 0 0 1 298 100 A118 64 0 0 1 180 164 A118 64 0 0 1 62 100 A118 64 0 0 1 180 36";

function RiderDot() {
  return <circle r="7" className="fill-(--accent)" />;
}

function StandardScene() {
  return (
    <svg viewBox="0 0 380 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <path
        d={STANDARD_PATH}
        fill="none"
        stroke="currentColor"
        className="text-(--border-strong)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <g>
        <RiderDot />
        <animateMotion
          dur="5.2s"
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;1"
          keySplines="0.42 0 0.58 1"
          path={STANDARD_PATH}
        />
      </g>
      <text x="24" y="186" className="fill-(--text-muted)" fontSize="10" letterSpacing="1.6">
        FREE ROAM
      </text>
    </svg>
  );
}

function SprintScene() {
  return (
    <svg viewBox="0 0 380 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <line
        x1="40"
        y1="110"
        x2="300"
        y2="110"
        className="stroke-(--border-strong)"
        strokeWidth="2"
        strokeDasharray="5 7"
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={70 + i * 55}
          y="108"
          width="22"
          height="4"
          rx="2"
          className="fill-(--accent)"
          opacity="0.35"
        >
          <animate
            attributeName="opacity"
            values="0;0.55;0"
            dur="1.4s"
            begin={`${i * 0.22}s`}
            repeatCount="indefinite"
          />
          <animate
            attributeName="x"
            values={`${70 + i * 55};${210 + i * 40}`}
            dur="1.4s"
            begin={`${i * 0.22}s`}
            repeatCount="indefinite"
          />
        </rect>
      ))}
      <circle cx="40" cy="110" r="6" className="fill-(--sky)" />
      {/* Finish post centered on the track line (y=110). */}
      <rect x="297" y="88" width="6" height="44" rx="3" className="fill-(--accent)">
        <animate
          attributeName="opacity"
          values="0.65;1;0.65"
          dur="1.3s"
          repeatCount="indefinite"
        />
      </rect>
      <text
        x="300"
        y="78"
        textAnchor="middle"
        className="fill-(--text-muted)"
        fontSize="10"
        letterSpacing="1.4"
      >
        FINISH
      </text>
      <g>
        <RiderDot />
        <animateMotion
          dur="2.2s"
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;1"
          keySplines="0.2 0.8 0.2 1"
          path={SPRINT_PATH}
        />
      </g>
      <text x="24" y="186" className="fill-(--text-muted)" fontSize="10" letterSpacing="1.6">
        RACE THE CLOCK
      </text>
    </svg>
  );
}

function CircuitScene() {
  return (
    <svg viewBox="0 0 380 200" className="h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
      <ellipse
        cx="180"
        cy="100"
        rx="118"
        ry="64"
        fill="none"
        stroke="currentColor"
        className="text-(--border-strong)"
        strokeWidth="2.5"
      />
      <ellipse
        cx="180"
        cy="100"
        rx="96"
        ry="48"
        fill="none"
        stroke="currentColor"
        className="text-(--border-soft)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      {/* Gate on the top of the oval — same x as path start. */}
      <line
        x1="180"
        y1="28"
        x2="180"
        y2="52"
        className="stroke-(--accent)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <text
        x="180"
        y="22"
        textAnchor="middle"
        className="fill-(--text-muted)"
        fontSize="10"
        letterSpacing="1.4"
      >
        GATE
      </text>
      <g>
        <RiderDot />
        <animateMotion dur="3.4s" repeatCount="indefinite" path={CIRCUIT_PATH} />
      </g>
      <text
        x="180"
        y="104"
        textAnchor="middle"
        className="fill-(--accent)"
        fontSize="11"
        letterSpacing="1.5"
      >
        <tspan>
          LAP
          <animate
            attributeName="opacity"
            values="0.35;1;0.35"
            dur="1.7s"
            repeatCount="indefinite"
          />
        </tspan>
      </text>
      <text x="24" y="186" className="fill-(--text-muted)" fontSize="10" letterSpacing="1.6">
        GATE CROSSINGS
      </text>
    </svg>
  );
}

function ModeScene({ mode }: { mode: RideModeId }) {
  if (mode === "sprint") return <SprintScene />;
  if (mode === "lap") return <CircuitScene />;
  return <StandardScene />;
}

export function HomeModesPlayground() {
  const [active, setActive] = useState<RideModeId>("sprint");
  const story = useMemo(
    () => rideModeStories.find((item) => item.id === active) ?? rideModeStories[0],
    [active],
  );

  return (
    <section id="modes" className="scroll-mt-20 border-t border-(--border-soft) py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-(--accent)">Ride modes</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-(--text-strong) sm:text-4xl">
            Three ways to turn asphalt into a game
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-(--text-muted) sm:text-base">
            Free roam when you want the road. Sprint when there&apos;s a finish to beat. Circuit when
            you&apos;re looping a gate — go-karts, track days, parking-lot runs.
          </p>
        </div>

        <div className="mt-10">
          <div
            role="tablist"
            aria-label="Ride modes"
            className="grid grid-cols-1 gap-2 sm:grid-cols-3"
          >
            {rideModeStories.map((mode) => {
              const selected = mode.id === active;
              return (
                <button
                  key={mode.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(mode.id)}
                  className={`rounded-2xl border px-4 py-4 text-left transition ${
                    selected
                      ? "border-(--accent) bg-(--accent-glow)"
                      : "border-(--border-soft) bg-(--surface) hover:border-(--border-strong)"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-lg font-bold text-(--text-strong)">
                      {mode.label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-(--text-muted)">
                      {mode.metric}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-(--text-muted)">{mode.hook}</p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 overflow-hidden rounded-3xl border border-(--border-soft) bg-(--surface)">
            <div className="relative h-52 border-b border-(--border-soft) bg-(--surface-soft) sm:h-60">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0"
                >
                  <ModeScene mode={active} />
                </motion.div>
              </AnimatePresence>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="px-6 py-6 sm:px-8"
              >
                <h3 className="font-display text-2xl font-bold text-(--text-strong)">{story.label}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-(--text-muted)">
                  {story.body}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
