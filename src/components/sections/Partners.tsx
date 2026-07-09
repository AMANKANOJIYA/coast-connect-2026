"use client";

import React from "react";
import { FadeIn, ScaleIn } from "@/components/motion";
import { WORKSHOP, PARTNERS } from "@/content/workshop";

const LEAD_ORG_LOGOS: Record<number, string> = {
  0: "/logo-gmu.png",
  1: "/logo-india-emblem.svg",
};

function PartnerLogo({
  name,
  shortName,
  color,
  logoUrl,
}: {
  name: string;
  shortName: string;
  color: string;
  logoUrl?: string;
}) {
  if (logoUrl) {
    return (
      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-white border border-border-light overflow-hidden transition-transform duration-200 hover:scale-105">
        <img
          src={logoUrl}
          alt={`${name} logo`}
          className="h-full w-full object-contain p-2"
        />
      </div>
    );
  }

  return (
    <div
      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 hover:scale-105"
      style={{ backgroundColor: color }}
    >
      <span className="text-xs font-extrabold tracking-wider text-white uppercase leading-tight text-center px-1">
        {shortName}
      </span>
    </div>
  );
}

function MarqueeLogos() {
  const logoPartners = PARTNERS.filter((p) => p.logoUrl);
  const items = [...logoPartners, ...logoPartners];

  return (
    <div className="relative overflow-hidden rounded-xl border border-border-light bg-bg-alt py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg-alt to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg-alt to-transparent" />

      <div className="marquee-track gap-10 px-4">
        {items.map((partner, i) => (
          <div
            key={`${partner.shortName}-${i}`}
            className="flex flex-col items-center gap-2 px-6"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white border border-border-light overflow-hidden">
              <img
                src={partner.logoUrl}
                alt={`${partner.name} logo`}
                className="h-full w-full object-contain p-1.5"
              />
            </div>
            <span className="text-[0.6rem] font-semibold text-fg-muted whitespace-nowrap">
              {partner.shortName}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Partners() {
  return (
    <section id="partners" className="section-blue-tint py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">Collaboration</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Partners &amp; Organizations
          </h2>
        </FadeIn>

        {/* Lead Organizations */}
        <FadeIn delay={0.1}>
          <div className="mt-10">
            <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
              Lead Organizations
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {WORKSHOP.leadOrganizations.map((org, i) => (
                <div
                  key={org}
                  className="group flex items-center gap-5 rounded-xl border-2 border-navy/10 bg-navy/[0.02] p-6 card-hover"
                >
                  {LEAD_ORG_LOGOS[i] ? (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white border border-border-light overflow-hidden transition-transform duration-200 group-hover:scale-105">
                      <img
                        src={LEAD_ORG_LOGOS[i]}
                        alt={i === 0 ? "GMU logo" : "DGS logo"}
                        className="h-full w-full object-contain p-1"
                      />
                    </div>
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-navy transition-transform duration-200 group-hover:scale-105">
                      <span className="text-sm font-extrabold tracking-wide text-white">
                        {i === 0 ? "GMU" : "DGS"}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="text-base font-semibold text-navy">{org}</p>
                    {org.includes("GMU") && (
                      <p className="mt-0.5 text-sm text-fg-muted">
                        Patron — {WORKSHOP.patron}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Speakers Invited */}
        <FadeIn delay={0.15}>
          <div className="mt-12">
            <h3 className="font-display text-xl font-bold text-navy sm:text-2xl">
              Speakers Invited
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {PARTNERS.map((partner, i) => (
                <ScaleIn key={partner.name} delay={i * 0.04}>
                  <div className="group flex items-start gap-4 rounded-xl border border-border bg-white p-5 card-hover h-full">
                    <PartnerLogo
                      name={partner.name}
                      shortName={partner.shortName}
                      color={partner.color}
                      logoUrl={partner.logoUrl}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-base font-semibold text-navy leading-snug">
                          {partner.name}
                        </p>
                        </div>
                      <div className="mt-2">
                        <p className="text-sm text-fg-muted italic">
                          Speaker: TBD
                        </p>
                      </div>
                    </div>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* Marquee logos row */}
        <FadeIn delay={0.2}>
          <div className="mt-12">
            <MarqueeLogos />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
