"use client";

import { useEffect } from "react";

import { buildCrewJoinAppSchemeUrl } from "@/lib/crew-links";

type Props = {
  tag?: string;
  password?: string;
};

/** On mobile, hand off crew invites to the native app. */
export function CrewAppHandoff({ tag, password }: Props) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const isMobile = /iPhone|iPad|iPod|Android/i.test(window.navigator.userAgent);
    if (!isMobile) return;

    window.location.href = buildCrewJoinAppSchemeUrl(tag ?? "", password);
  }, [password, tag]);

  return null;
}
