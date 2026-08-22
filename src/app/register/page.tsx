"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, XCircle, Mail } from "lucide-react";
import { FadeIn } from "@/components/motion";
import { WORKSHOP } from "@/content/workshop";

export default function RegisterPage() {
  return (
    <section className="bg-bg py-20 sm:py-28">
      <div className="mx-auto max-w-xl px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn>
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 ring-4 ring-red-100">
            <XCircle className="h-10 w-10 text-red-500" />
          </div>
          <h1 className="mt-6 font-display text-3xl font-bold text-navy">
            Registration Closed
          </h1>
          <p className="mt-3 text-base text-fg-secondary leading-relaxed">
            Registration for{" "}
            <span className="font-semibold text-navy">{WORKSHOP.name}</span> has
            been closed. Thank you to everyone who registered!
          </p>

          <div className="mt-8 rounded-2xl border border-border bg-white p-6 text-left">
            <h2 className="font-display text-lg font-bold text-navy">
              Workshop Details
            </h2>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-fg-secondary">Date</span>
                <span className="font-medium text-navy">{WORKSHOP.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-fg-secondary">Venue</span>
                <span className="font-medium text-navy">
                  {WORKSHOP.venueShort}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-navy/5 px-5 py-4 text-sm text-fg-secondary">
            <p className="flex items-center justify-center gap-2">
              <Mail className="h-4 w-4 text-navy" />
              For any queries, contact{" "}
              <a
                href={`mailto:${WORKSHOP.contactEmail}`}
                className="text-navy font-medium underline underline-offset-2"
              >
                {WORKSHOP.contactEmail}
              </a>
            </p>
          </div>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-navy hover:text-navy/70 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
