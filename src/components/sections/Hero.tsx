"use client";

import React from "react";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StaggerContainer, StaggerItem, FloatIn } from "@/components/motion";
import WaveBackground from "@/components/WaveBackground";
import { WORKSHOP } from "@/content/workshop";

const INFO_ITEMS = [
  {
    icon: CalendarDays,
    label: "Date",
    value: WORKSHOP.date,
    sub: null,
  },
  {
    icon: MapPin,
    label: "Venue",
    value: "Gujarat Maritime University",
    sub: "Gandhinagar, Gujarat",
  },
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100dvh] items-center overflow-hidden">
      {/* Marine animated background */}
      <WaveBackground />

      {/* Content — vertically centered via section flex + items-center */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-20 pb-24 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Left: text content */}
          <StaggerContainer className="lg:col-span-3">
            <StaggerItem>
              <div className="mb-6 flex items-center gap-4 sm:gap-5">
                <img
                  src="/logo-gmb.jpg"
                  alt="Directorate General of Maritime Administration (DGMA)"
                  className="h-14 w-auto rounded-md object-contain sm:h-16 lg:h-20"
                />
                <img
                  src="/logo-india-emblem.svg"
                  alt="National Emblem of India"
                  className="h-14 w-auto object-contain sm:h-16 lg:h-20"
                />
                <img
                  src="/logo-gmu.png"
                  alt="Gujarat Maritime University"
                  className="h-14 w-auto object-contain sm:h-16 lg:h-20"
                />
              </div>
            </StaggerItem>

            <StaggerItem>
              <p className="eyebrow text-gold mb-5">
                National Workshop &middot; {WORKSHOP.date} &middot; Gandhinagar
              </p>
            </StaggerItem>

            <StaggerItem>
              <h1 className="font-display text-[2.75rem] font-bold leading-[1.08] tracking-tight text-navy sm:text-6xl lg:text-7xl">
                Coast Connect
                <br />
                <span className="relative inline-block">
                  Workshop 2026
                  <span
                    className="absolute -bottom-2 left-0 h-1 w-20 rounded-full bg-gold"
                    aria-hidden="true"
                  />
                </span>
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-6 text-lg font-medium text-navy/80 sm:text-xl lg:text-2xl">
                {WORKSHOP.tagline}
              </p>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-fg-secondary">
                {WORKSHOP.subtitle}
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-6 inline-flex items-center gap-2 rounded-xl border-2 border-red-200 bg-red-50 px-5 py-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500">
                  <svg className="h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </span>
                <span className="text-base font-bold text-red-700">Registration is Closed</span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="mt-4 flex flex-wrap gap-4">
                <Button variant="gold" size="lg" asChild>
                  <a href="/schedule" className="gap-2">
                    View Schedule
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Right: floating glass info panel */}
          <FloatIn className="lg:col-span-2">
            <div className="glass-panel rounded-2xl p-8 sm:p-10">
              <h2 className="sr-only">Event details</h2>
              <dl className="divide-y divide-navy/10">
                {INFO_ITEMS.map((item) => (
                  <div
                    key={item.label}
                    className="flex gap-5 py-5 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-navy/10 to-[#1B6E7A]/10">
                      <item.icon className="h-6 w-6 text-navy" />
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-widest text-fg-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-lg font-semibold text-navy">
                        {item.value}
                        {item.sub && (
                          <>
                            <br />
                            <span className="text-base font-normal text-fg-secondary">
                              {item.sub}
                            </span>
                          </>
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </FloatIn>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 hidden sm:block"
        aria-hidden="true"
      >
        <div className="flex flex-col items-center gap-2 text-fg-muted/40">
          <span className="text-[0.6rem] font-medium uppercase tracking-widest">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-navy/20 to-transparent" />
        </div>
      </div>
    </section>
  );
}
