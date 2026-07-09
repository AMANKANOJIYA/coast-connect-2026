"use client";

import React from "react";
import { FileText, Globe, Lightbulb, BookOpen } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ScaleIn, FadeIn } from "@/components/motion";
import { OUTCOMES } from "@/content/workshop";

const ICON_MAP: Record<string, LucideIcon> = {
  FileText, Globe, Lightbulb, BookOpen,
};

export default function Outcomes() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">Deliverables</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Expected Outcomes
          </h2>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {OUTCOMES.map((outcome, i) => {
            const Icon = ICON_MAP[outcome.icon] || FileText;
            return (
              <ScaleIn key={outcome.text} delay={i * 0.08}>
                <div className="group relative overflow-hidden rounded-xl border border-border bg-white p-6 card-hover text-center">
                  {/* Shimmer top border */}
                  <div className="absolute inset-x-0 top-0 h-[2px] shimmer-border" />

                  {/* Number */}
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/15 to-gold/5 transition-transform duration-200 group-hover:scale-110">
                    <Icon className="h-6 w-6 text-gold" />
                  </div>

                  <p className="mt-4 text-sm font-semibold leading-snug text-navy">
                    {outcome.text}
                  </p>

                  {/* Subtle step number */}
                  <span className="mt-3 inline-block text-[0.65rem] font-bold text-gold/40 uppercase tracking-widest">
                    0{i + 1}
                  </span>
                </div>
              </ScaleIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
