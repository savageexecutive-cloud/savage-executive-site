"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { NAV_LINKS, SITE } from "@/lib/constants";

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
          <span className="italic text-gold">Executive</span>
        </Link>

        <div className="hidden lg:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-base text-bone/80 hover:text-gold-light transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-base bg-gold text-primary font-medium hover:bg-gold-light transition-colors"
          >
            Book a call
          </a>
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
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="display-md text-bone"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SITE.calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="mt-3 self-start px-6 py-3 bg-gold text-primary font-medium"
          >
            Book a call
          </a>
        </div>
      </div>
    </header>
  );
}
