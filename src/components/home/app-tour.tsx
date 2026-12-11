"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { APP_TOUR_POSTER, APP_TOUR_VIDEO } from "@/lib/home-videos";

/** The app's own 31 second walkthrough in one phone frame. Plays muted, pauses off-screen, and has a visible pause. */
export function AppTour() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true; // Safari ignores the attribute alone when hydrated

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      userPaused.current = true;
      video.pause();
      queueMicrotask(() => setPaused(true));
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (userPaused.current) return;
      if (entry.isIntersecting) void video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      void video.play().catch(() => {});
      setPaused(false);
    } else {
      userPaused.current = true;
      video.pause();
      setPaused(true);
    }
  };

  return (
    <figure className="hero__stage" style={{ margin: 0 }}>
      <div className="phone">
        <video
          ref={videoRef}
          src={APP_TOUR_VIDEO}
          poster={APP_TOUR_POSTER}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          disablePictureInPicture
          width={384}
          height={832}
          aria-label="INAZU app walkthrough: home screen and ride modes, leaderboards, crews, your stats and a saved night ride with its route"
        />
      </div>
      <button type="button" className="loop-toggle" onClick={toggle} aria-pressed={paused}>
        {paused ? <Play aria-hidden /> : <Pause aria-hidden />}
        {paused ? "Play the tour" : "Pause the tour"}
      </button>
    </figure>
  );
}
