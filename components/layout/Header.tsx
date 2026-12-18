"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/constants";

// The Money Executive page is a static file served by a rewrite, so it needs a
// full page load rather than client-side navigation.
function isStaticPage(href: string) {
  return href === "/the-money-executive";
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen ? "bg-primary border-b border-border" : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex items-center justify-between h-20" aria-label="Main">
        <Link href="/" className="flex items-baseline gap-2 font-display text-2xl">
          <span className="text-bone tracking-[0.08em]">SAVAGE</span>
          <span className="italic text-gold-light">Executive</span>
        </Link>

        <div className="hidden lg:flex items-baseline gap-10">
          {NAV_LINKS.filter((l) => l.href !== "/briefing").map((link) => {
            const NavLink = isStaticPage(link.href) ? "a" : Link;
            return (
              <NavLink
                key={link.label}
                href={link.href}
                className="text-base text-bone/80 hover:text-gold-light transition-colors"
              >
                {link.label}
              </NavLink>
            );
          })}
          <Link
            href="/briefing"
            className="text-base text-gold-light underline decoration-1 decoration-gold/70 underline-offset-8 hover:text-bone hover:decoration-bone transition-colors"
          >
            Get The Briefing
          </Link>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-bone text-base py-2"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>
      </nav>

      <div id="mobile-nav" hidden={!mobileOpen} className="lg:hidden">
        <div className="wrap pb-10 pt-4 flex flex-col gap-5">
          {NAV_LINKS.filter((l) => l.href !== "/briefing").map((link) => {
            const NavLink = isStaticPage(link.href) ? "a" : Link;
            return (
              <NavLink
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="display-md text-bone"
              >
                {link.label}
              </NavLink>
            );
          })}
          <Link
            href="/briefing"
            onClick={() => setMobileOpen(false)}
            className="mt-3 self-start display-md text-gold-light"
          >
            Get The Briefing
          </Link>
        </div>
      </div>
    </header>
  );
}
