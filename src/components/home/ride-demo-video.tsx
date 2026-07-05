"use client";

import { useEffect, useRef } from "react";
import { HOME_RIDE_DEMO_VIDEO } from "@/lib/home-videos";
import { IPhoneMock } from "./iphone-mock";

type Props = {
  className?: string;
};

function prepareVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
}

async function tryPlay(video: HTMLVideoElement) {
  prepareVideo(video);
  try {
    await video.play();
  } catch {
    // iOS may reject until the element is visible or media is ready.
  }
}

export function RideDemoVideo({ className = "" }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    prepareVideo(video);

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
      { threshold: 0.2 },
    );

    observer.observe(video);
    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);

    if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      play();
    }

    return () => {
      observer.disconnect();
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
    };
  }, []);

  return (
    <IPhoneMock align="end" className={className} size="md">
      <video
        ref={videoRef}
        src={HOME_RIDE_DEMO_VIDEO}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        controls={false}
        controlsList="nodownload noplaybackrate noremoteplayback"
        className="ride-demo-video absolute inset-0 h-full w-full scale-[1.04] object-cover object-[center_top] select-none"
        aria-hidden
        tabIndex={-1}
      />
    </IPhoneMock>
  );
}
