"use client";

import React from "react";
import { FadeIn, ScaleIn } from "@/components/motion";

const PATRONS = [
  {
    org: "Gujarat Maritime University (GMU), Gandhinagar, Gujarat",
    role: "Chief Patron",
    name: "Prof. (Dr.) S. Shanthakumar",
    photoUrl: "/dr_S_Santhkumar.jpg",
    logoUrl: "/logo-gmu.png",
  },
  {
    org: "Directorate General of Shipping (DGS), Ministry of Ports, Shipping & Waterways, Govt. of India",
    role: "Chief Patron",
    name: "Shri Shyam Jagannathan, IAS",
    photoUrl: "/ias.jpeg",
    logoUrl: "/logo-india-emblem.svg",
  },
  {
    org: "Dean, Academic Affairs, Gujarat Maritime University",
    role: "Patron",
    name: "Tanuja Kaushik",
    photoUrl: "/tanuja.jpeg",
    logoUrl: "/logo-gmu.png",
  },
];

export default function Patron() {
  return (
    <section className="section-blue-tint py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="eyebrow text-gold">Leadership</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">
            Patron
          </h2>
        </FadeIn>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {PATRONS.map((patron, i) => (
            <ScaleIn
              key={patron.name}
              delay={i * 0.1}
              className={
                PATRONS.length % 2 !== 0 && i === PATRONS.length - 1
                  ? "sm:col-span-2 sm:mx-auto sm:max-w-md sm:w-full"
                  : ""
              }
            >
              <div className="group rounded-2xl border-2 border-navy/15 bg-white p-10 shadow-md card-hover text-center">
                {patron.photoUrl ? (
                  <img
                    src={patron.photoUrl}
                    alt={patron.name}
                    className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-navy/10 shadow-md"
                  />
                ) : (
                  <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-mid ring-4 ring-navy/10 shadow-md">
                    <span className="text-2xl font-bold text-white">
                      {patron.name
                        .split(" ")
                        .filter(
                          (w) => w[0] === w[0]?.toUpperCase() && w.length > 1,
                        )
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  </div>
                )}
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-gold">
                  {patron.role}
                </p>
                <p className="mt-2 font-display text-xl font-bold text-navy">
                  {patron.name}
                </p>
                <div className="mx-auto mt-3 h-px w-16 bg-gradient-to-r from-transparent via-navy/15 to-transparent" />
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                  {patron.org}
                </p>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}
