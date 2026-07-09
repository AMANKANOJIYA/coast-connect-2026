"use client";

import React from "react";
import { MapPin, Plane, Train } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { WORKSHOP } from "@/content/workshop";

export default function Venue() {
  return (
    <section id="venue" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">Location</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Venue
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-5">
          <FadeIn delay={0.1} className="lg:col-span-3">
            <div className="aspect-video w-full overflow-hidden rounded-lg border border-border">
              <iframe
                src={WORKSHOP.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Gujarat Maritime University location"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-2">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold-muted">
                  <MapPin className="h-5 w-5 text-gold" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-navy">
                    Gujarat Maritime University
                  </h3>
                  <p className="mt-0.5 text-sm text-fg-secondary">
                    Gandhinagar, Gujarat, India
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-border bg-white p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-fg-muted">
                  Travel Information
                </h3>
                <p className="mt-1 text-xs text-gold font-medium">
                  Details to follow
                </p>

                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-3">
                    <Plane className="mt-0.5 h-4 w-4 shrink-0 text-navy/40" />
                    <p className="text-sm text-fg-secondary">
                      Sardar Vallabhbhai Patel International Airport,
                      Ahmedabad (~25 km)
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Train className="mt-0.5 h-4 w-4 shrink-0 text-navy/40" />
                    <p className="text-sm text-fg-secondary">
                      Gandhinagar Capital / Ahmedabad Junction railway
                      stations
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
