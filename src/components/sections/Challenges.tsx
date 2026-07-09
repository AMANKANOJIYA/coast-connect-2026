"use client";

import React from "react";
import { ScaleIn, FadeIn } from "@/components/motion";
import { CHALLENGES, WHY_IT_MATTERS } from "@/content/workshop";

export default function Challenges() {
  return (
    <section id="about" className="section-blue-tint py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">The Context</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Why This Workshop Matters
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-fg-secondary">
            {WHY_IT_MATTERS}
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.map((challenge, i) => (
            <ScaleIn key={challenge.number} delay={i * 0.06}>
              <div className="group h-full rounded-xl border border-border bg-white p-6 card-hover">
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-3xl font-bold text-gold/25 transition-colors duration-200 group-hover:text-gold/50">
                    {challenge.number}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-navy">
                  {challenge.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-secondary">
                  {challenge.detail}
                </p>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}
