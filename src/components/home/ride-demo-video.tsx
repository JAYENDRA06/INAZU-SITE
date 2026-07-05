"use client";

import { useEffect, useRef } from "react";
import { HOME_RIDE_DEMO_VIDEO } from "@/lib/home-videos";
import { IPhoneMock } from "./iphone-mock";

type Props = {
  className?: string;
};

export function RideDemoVideo({ className = "" }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    void video.play().catch(() => {});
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
        controls={false}
        controlsList="nodownload noplaybackrate noremoteplayback"
        className="ride-demo-video pointer-events-none absolute inset-0 h-full w-full scale-[1.04] object-cover object-[center_top] select-none"
        aria-label="INAZU ride screen demo"
      />
    </IPhoneMock>
  );
}
