import React from "react";
import Link from "next/link";
import { WORKSHOP } from "@/content/workshop";

const QUICK_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Tracks", href: "/#tracks" },
  { label: "Schedule", href: "/schedule" },
  { label: "Partners", href: "/#partners" },
  { label: "Venue", href: "/#venue" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  return (
    <footer className="no-print border-t border-border bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="font-display text-lg font-bold">
              Coast Connect 2026
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">
              A national workshop on the Coastal Shipping Act, 2025 — bringing
              together policymakers, industry, academia, and fishing communities
              to navigate India&apos;s maritime future.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Quick Links
            </h4>
            <ul className="mt-3 space-y-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              Contact
            </h4>
            <address className="mt-3 space-y-2 text-sm not-italic text-white/70">
              <p>Gujarat Maritime University</p>
              <p>Gandhinagar, Gujarat, India</p>
              <p>
                <a
                  href={`mailto:${WORKSHOP.contactEmail}`}
                  className="transition-colors hover:text-gold"
                >
                  {WORKSHOP.contactEmail}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          <p>
            &copy; 2026 Gujarat Maritime University. Organized in association
            with the Directorate General of Maritime Administration (DGMA), Ministry of Ports,
            Shipping &amp; Waterways, Government of India.
          </p>
        </div>
      </div>
    </footer>
  );
}
