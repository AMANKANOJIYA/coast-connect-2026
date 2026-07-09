"use client";

import React from "react";
import { AlertTriangle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion";
import type { Session, DaySchedule } from "@/types";

function getTrackBadgeVariant(
  badge?: string
): "trackA" | "trackB" | "trackC" | "trackD" | "plenary" | "outline" {
  switch (badge) {
    case "A":
      return "trackA";
    case "B":
      return "trackB";
    case "C":
      return "trackC";
    case "D":
      return "trackD";
    case "All":
    case "Inaugural":
      return "plenary";
    default:
      return "outline";
  }
}

function getTrackLabel(session: Session): string {
  if (session.trackBadge) {
    if (session.trackBadge === "All") return "All Tracks";
    if (session.trackBadge === "Inaugural") return "Inaugural Plenary";
    return `Track ${session.trackBadge}`;
  }
  return session.track;
}

function isBreak(session: Session): boolean {
  return (
    session.track === "Break" ||
    session.track === "Registration" ||
    session.track === "Evening"
  );
}

function SessionCard({ session, index }: { session: Session; index: number }) {
  const breakSession = isBreak(session);

  if (breakSession) {
    return (
      <FadeIn delay={index * 0.03}>
        <div className="flex items-center gap-4 py-3">
          <div className="w-28 shrink-0 text-right sm:w-36">
            <span className="text-xs font-medium text-fg-muted">
              {session.time}
            </span>
          </div>
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-medium text-fg-muted whitespace-nowrap">
            {session.title}
          </span>
          <div className="h-px flex-1 bg-border" />
        </div>
      </FadeIn>
    );
  }

  return (
    <FadeIn delay={index * 0.03}>
      <div className="flex gap-4 py-3">
        <div className="w-28 shrink-0 pt-1 text-right sm:w-36">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-fg-muted">
            <Clock className="h-3 w-3 hidden sm:block" />
            {session.time}
          </div>
        </div>

        <div className="relative flex flex-col items-center">
          <div
            className="h-3 w-3 shrink-0 rounded-full border-2 border-navy bg-white mt-1.5"
            aria-hidden="true"
          />
          <div
            className="w-px flex-1 bg-border"
            aria-hidden="true"
          />
        </div>

        <div className="flex-1 rounded-lg border border-border bg-white p-4 transition-shadow hover:shadow-sm min-w-0 mb-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={getTrackBadgeVariant(session.trackBadge)}>
              {getTrackLabel(session)}
            </Badge>
          </div>

          <h3 className="mt-2 text-sm font-semibold text-navy leading-snug">
            {session.title}
          </h3>

          {session.realChallenge && (
            <div className="mt-2 flex gap-2 rounded-md bg-gold/5 border border-gold/15 p-2.5">
              <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
              <p className="text-xs font-medium text-navy/80 leading-relaxed">
                {session.realChallenge}
              </p>
            </div>
          )}

          {session.description && (
            <p className="mt-2 text-xs leading-relaxed text-fg-secondary">
              {session.description}
            </p>
          )}

          {session.speakers && (
            <p className="mt-2 text-[0.65rem] font-medium text-fg-muted">
              {session.speakers}
            </p>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

export default function ScheduleView({
  schedule,
}: {
  schedule: DaySchedule;
}) {
  return (
    <div>
      <div className="mb-6">
        <h3 className="font-display text-xl font-bold text-navy">
          {schedule.title}
        </h3>
        <p className="mt-1 text-sm text-fg-secondary">{schedule.subtitle}</p>
      </div>

      <div className="space-y-0">
        {schedule.sessions.map((session, i) => (
          <SessionCard
            key={`${session.time}-${session.title}`}
            session={session}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}
