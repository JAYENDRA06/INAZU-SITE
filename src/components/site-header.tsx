"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "/#modes", label: "Modes" },
  { href: "/#crews", label: "Crews" },
  { href: "/#leaderboards", label: "Boards" },
  { href: "/#features", label: "Features" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header className="slab">
      <div className="container">
        <div className="slab__row">
          <Link href="/" className="slab__brand" aria-label="INAZU home">
            <span className="slab__logo">
              <Image src="/logo.svg" alt="" width={18} height={18} priority />
            </span>
            <span className="slab__word">INAZU</span>
          </Link>

          <nav className="slab__links" aria-label="Main">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="slab__actions">
            <ThemeToggle />
            <Link href="/#download" className="btn-primary slab__get">
              Get the app
            </Link>
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={isOpen}
              aria-controls="site-menu"
              onClick={() => setIsOpen((prev) => !prev)}
              className="icon-btn slab__toggle"
            >
              {isOpen ? <X aria-hidden /> : <Menu aria-hidden />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <nav id="site-menu" className="slab__menu" aria-label="Main">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
            <Link href="/#download" onClick={() => setIsOpen(false)} className="btn-primary">
              Get the app
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
