import { siteUrl } from "@/lib/site-config";

export function buildCrewJoinWebUrl(tag: string, password?: string): string {
  const params = new URLSearchParams();
  const cleanTag = tag.trim();
  if (cleanTag) params.set("tag", cleanTag);
  const cleanPassword = password?.trim();
  if (cleanPassword) params.set("p", cleanPassword);
  const q = params.toString();
  return `${siteUrl}/crews/join${q ? `?${q}` : ""}`;
}

export function buildCrewJoinAppSchemeUrl(tag: string, password?: string): string {
  const params = new URLSearchParams();
  const cleanTag = tag.trim();
  if (cleanTag) params.set("tag", cleanTag);
  const cleanPassword = password?.trim();
  if (cleanPassword) params.set("p", cleanPassword);
  const q = params.toString();
  return `inazu://crews/join${q ? `?${q}` : ""}`;
}
