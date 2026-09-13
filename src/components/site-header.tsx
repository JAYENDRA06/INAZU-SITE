"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { androidBetaPagePath, appStoreUrl, siteTagline } from "@/lib/site-config";

const links = [
  { href: "/#modes", label: "Modes" },
  { href: "/#crews", label: "Crews" },
  { href: "/#leaderboards", label: "Boards" },
  { href: "/#features", label: "Features" },
  { href: "/about", label: "About" },
  { href: androidBetaPagePath, label: "Android beta" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 0);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        solid || isOpen ? "border-b border-(--border-soft) bg-(--background)" : "border-b border-transparent bg-transparent"
      }`}
    >
      {isOpen ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      ) : null}

      <div className="relative z-50 mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="INAZU home">
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-(--border-strong)"
            style={{ backgroundColor: "var(--logo-bg)" }}
          >
            <Image src="/logo.svg" alt="" width={16} height={16} priority />
          </span>
          <div className="hidden sm:block">
            <p className="font-display text-sm font-bold leading-none text-(--text-strong)">INAZU</p>
            <p className="mt-0.5 text-xs text-(--text-muted)">{siteTagline}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-(--text-muted) transition hover:text-(--text-strong)"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden md:block">
            <a
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-4 py-2 text-sm"
            >
              Get the app
            </a>
          </div>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-(--border-strong) bg-(--surface) text-(--text-strong) md:hidden"
          >
            {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="relative z-50 border-t border-(--border-soft) bg-(--background) px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-(--text-strong)"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="btn-primary mt-2"
            >
              Get the app
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
