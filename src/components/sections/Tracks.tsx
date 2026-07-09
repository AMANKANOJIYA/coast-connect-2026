"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ScaleIn, FadeIn } from "@/components/motion";
import { TRACKS } from "@/content/workshop";

function TrackCard({ track, index }: { track: (typeof TRACKS)[number]; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const badgeVariant = `track${track.letter}` as "trackA" | "trackB" | "trackC" | "trackD";

  return (
    <ScaleIn delay={index * 0.08}>
      <div
        className="group h-full rounded-xl border border-border bg-white card-hover"
        style={{ borderTopColor: track.color, borderTopWidth: "3px" }}
      >
        <div className="p-6">
          <div className="flex items-center gap-3">
            <Badge variant={badgeVariant}>Track {track.letter}</Badge>
          </div>
          <h3 className="mt-3 font-display text-lg font-bold text-navy">
            {track.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
            {track.description}
          </p>

          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-navy hover:text-navy-light transition-colors cursor-pointer"
            aria-expanded={expanded}
          >
            {expanded ? "Hide" : "Show"} focus areas
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {expanded && (
            <ul className="mt-3 space-y-1.5 border-t border-border pt-3">
              {track.focusAreas.map((area) => (
                <li
                  key={area.text}
                  className="flex gap-2 text-sm text-fg-secondary"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full"
                    style={{ backgroundColor: track.color }}
                    aria-hidden="true"
                  />
                  {area.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </ScaleIn>
  );
}

export default function Tracks() {
  return (
    <section id="tracks" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">Programme Structure</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            The Four Tracks
          </h2>
          <p className="mt-3 max-w-2xl text-base text-fg-secondary">
            Sessions are organised across four thematic tracks, each led by a
            dedicated partner institution. Tracks converge in plenary sessions
            for cross-domain dialogue.
          </p>
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {TRACKS.map((track, i) => (
            <TrackCard key={track.letter} track={track} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
