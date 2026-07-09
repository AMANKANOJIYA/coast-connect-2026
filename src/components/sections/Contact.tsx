"use client";

import React from "react";
import { Mail, Phone } from "lucide-react";
import { FadeIn, SlideIn } from "@/components/motion";
import {
  PROGRAMME_COORDINATORS,
  WORKSHOP_COORDINATORS,
} from "@/content/workshop";

function Avatar({
  initials,
  gradientFrom,
  gradientTo,
  photoUrl,
  size = "md",
}: {
  initials: string;
  gradientFrom: string;
  gradientTo: string;
  photoUrl?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClasses = {
    sm: "h-10 w-10 text-xs",
    md: "h-14 w-14 text-sm",
    lg: "h-16 w-16 text-base",
  };

  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={initials}
        className={`${sizeClasses[size]} shrink-0 rounded-full object-cover ring-2 ring-white shadow-sm`}
      />
    );
  }

  return (
    <div
      className={`${sizeClasses[size]} flex shrink-0 items-center justify-center rounded-full font-bold text-white shadow-sm ring-2 ring-white`}
      style={{
        background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
      }}
    >
      {initials}
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">Get in Touch</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Contact &amp; Coordinators
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {/* Left column */}
          <SlideIn direction="left" delay={0.1}>
            <div className="space-y-5">
              {/* Programme Coordinators */}
              <div className="rounded-xl border border-border bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">
                  Programme Coordinators
                </h3>
                <div className="mt-5 space-y-6">
                  {PROGRAMME_COORDINATORS.map((c) => (
                    <div key={c.name} className="group flex gap-4">
                      <Avatar
                        initials={c.initials}
                        gradientFrom={c.gradientFrom}
                        gradientTo={c.gradientTo}
                        photoUrl={c.photoUrl}
                        size="lg"
                      />
                      <div className="min-w-0">
                        <p className="text-base font-semibold text-navy">
                          {c.name}
                        </p>
                        <p className="text-xs text-fg-muted leading-relaxed">
                          {c.title}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                          <a
                            href={`mailto:${c.email}`}
                            className="inline-flex items-center gap-1.5 text-xs text-fg-secondary hover:text-navy transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {c.email}
                          </a>
                          {c.phone && (
                            <a
                              href={`tel:${c.phone.replace(/\s/g, "")}`}
                              className="inline-flex items-center gap-1.5 text-xs text-fg-secondary hover:text-navy transition-colors"
                            >
                              <Phone className="h-3.5 w-3.5" />
                              {c.phone}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Coordinators */}
              <div className="rounded-xl border border-border bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">
                  Coordinators
                </h3>
                <div className="mt-4 space-y-5">
                  {WORKSHOP_COORDINATORS.coordinators.map((c) => (
                    <div key={c.name} className="flex gap-4">
                      <Avatar
                        initials={c.initials}
                        gradientFrom={c.gradientFrom}
                        gradientTo={c.gradientTo}
                        photoUrl={c.photoUrl}
                        size="md"
                      />
                      <div>
                        <p className="text-sm font-semibold text-navy">
                          {c.name}
                        </p>
                        <p className="text-xs text-fg-muted">
                          {c.institution}
                        </p>
                        {c.email && (
                          <a
                            href={`mailto:${c.email}`}
                            className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-fg-secondary hover:text-navy transition-colors"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            {c.email}
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SlideIn>

          {/* Right column */}
          <SlideIn direction="right" delay={0.15}>
            <div className="space-y-5">
              {/* Organising Committee Members */}
              <div className="rounded-xl border border-border bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">
                  Organising Committee Members
                </h3>
                <div className="mt-4 space-y-5">
                  {WORKSHOP_COORDINATORS.organizingCommittee.map((m) => (
                    <div key={m.name} className="flex gap-4">
                      <Avatar
                        initials={m.initials}
                        gradientFrom={m.gradientFrom}
                        gradientTo={m.gradientTo}
                        photoUrl={m.photoUrl}
                        size="md"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy">
                          {m.name}
                        </p>
                        <p className="text-xs text-fg-muted">{m.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Student Volunteers */}
              <div className="rounded-xl border border-border bg-white p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-fg-muted">
                  Student Volunteers
                </h3>
                <div className="mt-4 space-y-5">
                  {WORKSHOP_COORDINATORS.studentVolunteers.map((v) => (
                    <div key={v.name} className="flex gap-4">
                      <Avatar
                        initials={v.initials}
                        gradientFrom={v.gradientFrom}
                        gradientTo={v.gradientTo}
                        photoUrl={v.photoUrl}
                        size="md"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-navy">
                          {v.name}
                          <span className="ml-1.5 text-xs font-normal text-fg-muted">
                            ({v.institution})
                          </span>
                        </p>
                        <p className="text-xs text-fg-muted">{v.role}</p>
                        <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                          {v.email && (
                            <a
                              href={`mailto:${v.email}`}
                              className="inline-flex items-center gap-1.5 text-xs text-fg-secondary hover:text-navy transition-colors"
                            >
                              <Mail className="h-3 w-3" />
                              {v.email}
                            </a>
                          )}
                          {v.phone && (
                            <a
                              href={`tel:${v.phone.replace(/\s/g, "")}`}
                              className="inline-flex items-center gap-1.5 text-xs text-fg-secondary hover:text-navy transition-colors"
                            >
                              <Phone className="h-3 w-3" />
                              {v.phone}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SlideIn>
        </div>
      </div>
    </section>
  );
}
