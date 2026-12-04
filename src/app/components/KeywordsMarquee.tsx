"use client";

import React from "react";

const TEXT_WORDS = [
  "Moving Leads",
  "Google LSA",
  "Web Design",
  "Booked Jobs",
  "Movers",
];

const LOOP = [...TEXT_WORDS, ...TEXT_WORDS, ...TEXT_WORDS, ...TEXT_WORDS];

/* Faces right: the marquee scrolls left-to-right, so the trucks "drive" forward. */
function TruckGlyph() {
  return (
    <svg className="cases__text-truck" viewBox="0 0 64 40" fill="currentColor" aria-hidden="true">
      <path d="M2 6a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v24H2z" />
      <path d="M42 12h10a4 4 0 0 1 3.2 1.6l6 8A4 4 0 0 1 62 24v6H42z" />
      <circle cx="14" cy="32" r="6" />
      <circle cx="50" cy="32" r="6" />
    </svg>
  );
}

export default function KeywordsMarquee() {
  return (
    <div className="cases__text-marquee">
      <div className="cases__text-group">
        {LOOP.map((w, i) => (
          <div key={i} className="cases__text-item">
            {w} <TruckGlyph />
          </div>
        ))}
      </div>
      <div className="cases__text-group" aria-hidden="true">
        {LOOP.map((w, i) => (
          <div key={i + 100} className="cases__text-item">
            {w} <TruckGlyph />
          </div>
        ))}
      </div>
    </div>
  );
}
