"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WORKSHOP } from "@/content/workshop";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Tracks", href: "/#tracks" },
  { label: "Schedule", href: "/schedule" },
  { label: "Partners", href: "/#partners" },
  { label: "Contact", href: "/#contact" },
  { label: "Register", href: "/register" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white/60 backdrop-blur-xl shadow-sm border-b border-white/30"
          : "bg-white/95 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-base font-bold text-navy font-display">
            Coast Connect 2026
          </span>
          <span className="text-[0.65rem] font-medium tracking-wide text-fg-muted uppercase">
            GMU &times; DGMA
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-fg-secondary transition-colors hover:text-navy hover:bg-navy/5"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-fg-secondary hover:bg-navy/5 md:hidden cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-white md:hidden">
          <nav className="mx-auto max-w-7xl space-y-1 px-4 py-3" aria-label="Mobile">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-md px-3 py-2.5 text-sm font-medium text-fg-secondary hover:bg-navy/5 hover:text-navy"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Button variant="gold" size="sm" asChild className="w-full">
                <a href={WORKSHOP.registrationUrl}>Register</a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
