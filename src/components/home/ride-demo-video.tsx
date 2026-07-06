"use client";

import { useEffect, useRef } from "react";
import { HOME_RIDE_DEMO_VIDEO } from "@/lib/home-videos";
import { IPhoneMock } from "./iphone-mock";

type Props = {
  className?: string;
};

function configureVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.loop = true;
  video.controls = false;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
}

async function tryPlay(video: HTMLVideoElement) {
  configureVideo(video);
  if (video.paused) {
    try {
      await video.play();
    } catch {
      // Safari may defer playback until the element is visible.
    }
  }
}

export function RideDemoVideo({ className = "" }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    configureVideo(video);
    video.src = HOME_RIDE_DEMO_VIDEO;
    video.load();

    const play = () => {
      void tryPlay(video);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          play();
        } else {
          video.pause();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -5% 0px" },
    );

    observer.observe(video);

    video.addEventListener("loadedmetadata", play);
    video.addEventListener("canplay", play);

    const unlock = () => play();
    window.addEventListener("touchstart", unlock, { once: true, passive: true });

    play();

    return () => {
      observer.disconnect();
      video.removeEventListener("loadedmetadata", play);
      video.removeEventListener("canplay", play);
      window.removeEventListener("touchstart", unlock);
    };
  }, []);

  return (
    <IPhoneMock align="end" className={className} size="md">
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        className="ride-demo-video absolute inset-0 h-full w-full scale-[1.04] object-cover object-[center_top] select-none"
        aria-hidden
        tabIndex={-1}
      />
    </IPhoneMock>
  );
}
