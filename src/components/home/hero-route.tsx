"use client";

import { useEffect, useRef, useState } from "react";
import { GiRaceCar } from "react-icons/gi";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

export const HERO_ROUTE_PATH = "M-40 320 C 200 120, 360 380, 540 200 S 860 80, 1160 240";

type MarkerPose = {
  x: number;
  y: number;
  angle: number;
};

function poseOnPath(path: SVGPathElement, progress: number): MarkerPose {
  const length = path.getTotalLength();
  const at = Math.max(0, Math.min(1, progress)) * length;
  const point = path.getPointAtLength(at);
  const ahead = path.getPointAtLength(Math.min(at + 4, length));
  const angle = (Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180) / Math.PI;
  return { x: point.x, y: point.y, angle };
}

function RaceCarMarker({ pose }: { pose: MarkerPose }) {
  return (
    <g transform={`translate(${pose.x} ${pose.y}) rotate(${pose.angle})`}>
      <circle r="13" className="home-route-marker-shadow" />
      <foreignObject x="-14" y="-14" width="28" height="28">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            color: "var(--accent)",
            opacity: 0.8,
          }}
        >
          <GiRaceCar size={22} aria-hidden />
        </div>
      </foreignObject>
    </g>
  );
}

export function HeroRoute() {
  const pathRef = useRef<SVGPathElement | null>(null);
  const [marker, setMarker] = useState<MarkerPose>({ x: -40, y: 320, angle: 0 });

  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"],
  });

  const pathProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);
  // Keep the hero car in the first viewport only — otherwise it floats over Modes and looks broken.
  const routeOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 0.45, 0]);

  useMotionValueEvent(pathProgress, "change", (value) => {
    const path = pathRef.current;
    if (!path) return;
    setMarker(poseOnPath(path, value));
  });

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    setMarker(poseOnPath(path, 0));
  }, []);

  return (
    <motion.div className="home-route-fixed" style={{ opacity: routeOpacity }} aria-hidden>
      <svg viewBox="0 0 1200 440" preserveAspectRatio="xMidYMid slice" className="home-route-svg">
        <path className="home-route-track" d={HERO_ROUTE_PATH} />
        <motion.path className="home-route-fill" d={HERO_ROUTE_PATH} style={{ pathLength: pathProgress }} />
        <motion.path
          className="home-route-progress"
          d={HERO_ROUTE_PATH}
          ref={pathRef}
          style={{ pathLength: pathProgress }}
        />
        <RaceCarMarker pose={marker} />
      </svg>
    </motion.div>
  );
}
