"use client";

import React, { useState } from "react";
import {
  Ship,
  Anchor,
  Fish,
  Truck,
  Landmark,
  GraduationCap,
  Cpu,
  Shield,
  ArrowRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScaleIn } from "@/components/motion";
import { FadeIn } from "@/components/motion";
import { STAKEHOLDERS } from "@/content/workshop";

const ICON_MAP: Record<string, LucideIcon> = {
  Ship, Anchor, Fish, Truck, Landmark, GraduationCap, Cpu, Shield,
};

function StakeholderCard({
  stakeholder,
  index,
}: {
  stakeholder: (typeof STAKEHOLDERS)[number];
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const Icon = ICON_MAP[stakeholder.icon] || Ship;

  return (
    <ScaleIn delay={index * 0.05}>
      <div
        className="group relative h-full cursor-pointer rounded-xl border border-border bg-white p-6 card-hover"
        onClick={() => setExpanded(!expanded)}
        onKeyDown={(e) => e.key === "Enter" && setExpanded(!expanded)}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
      >
        {/* Icon */}
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 transition-colors duration-200 group-hover:bg-gold/10">
          <Icon className="h-6 w-6 text-navy transition-colors duration-200 group-hover:text-gold" />
        </div>

        {/* Title */}
        <h3 className="mt-4 text-base font-bold text-navy">
          {stakeholder.group}
        </h3>

        {/* Headline */}
        <p className="mt-1.5 text-sm leading-relaxed text-fg-secondary">
          {stakeholder.headline}
        </p>

        {/* Expand indicator */}
        <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gold/70 transition-colors group-hover:text-gold">
          {expanded ? "Less" : "Learn more"}
          <ArrowRight className={`h-3 w-3 transition-transform duration-200 ${expanded ? "rotate-90" : ""}`} />
        </div>

        {/* Expanded bullets */}
        {expanded && (
          <ul className="mt-3 space-y-2 border-t border-border pt-3">
            {stakeholder.points.map((point) => (
              <li key={point} className="flex gap-2 text-xs leading-relaxed text-fg-secondary">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        )}
      </div>
    </ScaleIn>
  );
}

export default function Stakeholders() {
  return (
    <section className="section-blue-deep py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">Audience</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Who Should Attend
          </h2>
          <p className="mt-3 max-w-2xl text-base text-fg-secondary">
            The Coastal Shipping Act 2025 impacts every participant in India&apos;s
            maritime ecosystem. Select a group to see specific relevance.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAKEHOLDERS.map((s, i) => (
            <StakeholderCard key={s.group} stakeholder={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
