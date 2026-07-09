"use client";

import React from "react";

/**
 * Marine animated background — Safari-compatible.
 *
 * Each wave is a single continuous SVG path spanning 0→2880 (double viewport)
 * inside a 200%-wide container that scrolls via translateX(-50%).
 * This eliminates the seam that appears when using two separate translated paths.
 *
 * The boat sits BETWEEN wave layers (behind the front wave, in front of the back waves)
 * so it looks submerged in the ocean.
 */

function Boat() {
  return (
    <div className="boat-container">
      <svg
        viewBox="0 0 120 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="boat-icon"
      >
        {/* Hull */}
        <path
          d="M15,62 Q20,78 60,78 Q100,78 105,62 Z"
          fill="#0B2545"
          fillOpacity="0.85"
        />
        {/* Hull waterline */}
        <path
          d="M22,66 Q26,74 60,74 Q94,74 98,66 Z"
          fill="#1B6E7A"
          fillOpacity="0.25"
        />

        {/* Cabin */}
        <rect x="42" y="46" width="26" height="17" rx="3" fill="#13395E" fillOpacity="0.75" />
        {/* Cabin roof */}
        <path d="M40,46 L55,40 L70,46 Z" fill="#0B2545" fillOpacity="0.5" />
        {/* Cabin windows */}
        <rect x="47" y="50" width="6" height="5" rx="1" fill="#D6E6F5" fillOpacity="0.7" />
        <rect x="57" y="50" width="6" height="5" rx="1" fill="#D6E6F5" fillOpacity="0.7" />

        {/* Mast */}
        <line x1="55" y1="6" x2="55" y2="46" stroke="#0B2545" strokeWidth="2.5" strokeOpacity="0.75" />

        {/* Main sail */}
        <path
          d="M57,8 L57,44 L88,44 Z"
          fill="#C9A227"
          fillOpacity="0.6"
        />
        {/* Sail crease */}
        <line x1="57" y1="26" x2="73" y2="26" stroke="#C9A227" strokeWidth="0.8" strokeOpacity="0.3" />
        <line x1="57" y1="36" x2="80" y2="36" stroke="#C9A227" strokeWidth="0.5" strokeOpacity="0.2" />

        {/* Front sail (jib) */}
        <path
          d="M53,10 L53,42 L32,42 Z"
          fill="white"
          fillOpacity="0.45"
        />

        {/* Flag */}
        <path
          d="M55,6 L55,12 L46,9 Z"
          fill="#C9A227"
          fillOpacity="0.7"
        />
      </svg>
    </div>
  );
}

export default function WaveBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(170deg, #D6E6F5 0%, #E8F0F8 25%, #F0F5FA 55%, #EDF4FB 100%)",
        }}
      />

      {/* ── Top wave accent ── */}
      <div className="absolute top-0 left-0 w-full" style={{ height: "20%" }}>
        <svg
          className="wave-scroll-slow absolute top-0 left-0 h-full"
          style={{ width: "200%" }}
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 C120,30 240,90 360,60 C480,30 600,90 720,60 C840,30 960,90 1080,60 C1200,30 1320,90 1440,60 C1560,30 1680,90 1800,60 C1920,30 2040,90 2160,60 C2280,30 2400,90 2520,60 C2640,30 2760,90 2880,60 L2880,0 L0,0 Z"
            fill="#0B2545"
            fillOpacity="0.06"
          />
        </svg>
      </div>

      {/* ── Bottom waves ── */}
      {/* Wave 1 (back) — deepest navy, slowest — z-index: 1 */}
      <svg
        className="wave-scroll-slow absolute bottom-0 left-0"
        style={{ width: "200%", height: "35%", zIndex: 1 }}
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,55 C120,25 240,80 360,50 C480,20 600,80 720,55 C840,25 960,80 1080,50 C1200,20 1320,80 1440,55 C1560,25 1680,80 1800,50 C1920,20 2040,80 2160,55 C2280,25 2400,80 2520,50 C2640,20 2760,80 2880,55 L2880,120 L0,120 Z"
          fill="#0B2545"
          fillOpacity="0.18"
        />
      </svg>

      {/* Wave 2 (mid) — teal, medium speed — z-index: 2 */}
      <svg
        className="wave-scroll-mid absolute bottom-0 left-0"
        style={{ width: "200%", height: "30%", zIndex: 2 }}
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C100,35 220,85 360,58 C500,30 620,88 760,60 C900,32 1020,85 1160,58 C1300,30 1440,88 1440,60 C1540,35 1660,85 1800,58 C1940,30 2060,88 2200,60 C2340,32 2460,85 2600,58 C2740,30 2880,88 2880,60 L2880,120 L0,120 Z"
          fill="#13395E"
          fillOpacity="0.14"
        />
      </svg>

      {/* ── Boat — sits between wave 2 and wave 3 — z-index: 3 ── */}
      <Boat />

      {/* Wave 3 (front) — lightest, fastest — z-index: 4 */}
      <svg
        className="wave-scroll-fast absolute bottom-0 left-0"
        style={{ width: "200%", height: "25%", zIndex: 4 }}
        viewBox="0 0 2880 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,62 C140,38 280,88 420,60 C560,32 680,85 820,62 C960,38 1100,88 1240,60 C1340,40 1440,75 1440,62 C1580,38 1720,88 1860,60 C2000,32 2120,85 2260,62 C2400,38 2540,88 2680,60 C2780,40 2880,75 2880,62 L2880,120 L0,120 Z"
          fill="#1B6E7A"
          fillOpacity="0.10"
        />
      </svg>

      {/* ── Floating particles — z-index: 0 (behind everything) ── */}
      <div className="particle particle-1" />
      <div className="particle particle-2" />
      <div className="particle particle-3" />
      <div className="particle particle-4" />
      <div className="particle particle-5" />
      <div className="particle particle-6" />
      <div className="particle particle-7" />
      <div className="particle particle-8" />
    </div>
  );
}
