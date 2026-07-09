"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion";
import ScheduleView from "@/components/sections/ScheduleView";
import { SCHEDULE_DAY1, SCHEDULE_DAY2, WORKSHOP } from "@/content/workshop";

export default function SchedulePage() {
  return (
    <section className="bg-bg py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-navy transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <p className="eyebrow text-gold">Programme</p>
          <h1 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Workshop Schedule
          </h1>
          <p className="mt-2 text-base text-fg-secondary">
            {WORKSHOP.date} &middot; {WORKSHOP.venueShort}
          </p>

          <div className="mt-4">
            <Button variant="gold" size="sm" asChild>
              <a href={WORKSHOP.registrationUrl}>Register Now</a>
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="mt-10">
            <Tabs defaultValue="day1">
              <TabsList>
                <TabsTrigger value="day1">Day 1 — 22 August</TabsTrigger>
                <TabsTrigger value="day2">Day 2 — 23 August</TabsTrigger>
              </TabsList>

              <TabsContent value="day1">
                <ScheduleView schedule={SCHEDULE_DAY1} />
              </TabsContent>

              <TabsContent value="day2" className="print-break">
                <ScheduleView schedule={SCHEDULE_DAY2} />
              </TabsContent>
            </Tabs>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
