"use client";

import React, { useState } from "react";
import Image from "next/image";
import PixelEye from "./PixelEye";
import Link from "next/link";
import ScrollRevealText from "./ScrollRevealText";
import { WEBSITES } from "@/content/portfolio";

/* Website previews on the homepage. Data lives in src/content/portfolio.ts. */
type CaseStudy = {
  theme: "dark" | "light";
  name: string;
  meta: string;
  results: string[];
  src?: string;
  from: string;
  to: string;
  href?: string;
};

const CASES: CaseStudy[] = WEBSITES.map((site, i) => ({
  theme: i % 2 === 0 ? "dark" : "light",
  name: site.name,
  meta: site.meta,
  results: site.highlights,
  src: site.image,
  from: "#1b2632",
  to: "#34424f",
  href: site.href,
}));

/* Each marquee group must be wider than the viewport or the loop shows a gap,
   so with few projects the list is repeated until it has at least 4 cards. */
const MIN_CARDS_PER_GROUP = 4;
const MARQUEE_CASES: CaseStudy[] = Array.from(
  { length: Math.ceil(MIN_CARDS_PER_GROUP / CASES.length) },
  () => CASES,
).flat();

function Check() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12.5l4 4 10-11"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CaseStudies() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="cases" aria-label="Results and case studies">
      <div className="cases__head">
        <div>
          <h2 className="cases__heading">
            <ScrollRevealText text="Websites Built to Book More Moves." />
          </h2>
          <p className="cases__sub">
            Conversion-focused websites built for moving companies.
          </p>
          <div className="cases__links">
            <Link href="/portfolio" className="cases__link">
              Website portfolio
            </Link>
            <Link href="/case-studies" className="cases__link">
              Case studies
            </Link>
          </div>
        </div>
      </div>

      <div className="cases__track">
        <div className="cases__marquee">
          <div className={`cases__marquee-group ${isPaused ? "is-paused" : ""}`}>
            {MARQUEE_CASES.map((c, idx) => {
              const mediaContent = (
                <>
                  {c.src ? (
                    <Image
                      className="cs-card__img"
                      src={c.src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 80vw, 40vw"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="cs-card__img"
                      style={{
                        background: `linear-gradient(150deg, ${c.from}, ${c.to})`,
                      }}
                    />
                  )}
                  <div className="cs-card__eye">
                    <div className="cs-card__eye-circle">
                      <PixelEye />
                    </div>
                  </div>
                </>
              );

              return (
                <article key={`${c.name}-${idx}`} className="cs-card" data-theme={c.theme}>
                  <div 
                    className="cs-card__media"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: "block", position: "relative", width: "100%", height: "100%" }}
                      >
                        {mediaContent}
                      </a>
                    ) : (
                      mediaContent
                    )}
                  </div>

                  <div className="cs-card__body">
                    <h3 className="cs-card__name">{c.name}</h3>
                    <p className="cs-card__meta">{c.meta}</p>
                    <ul className="cs-card__results">
                      {c.results.map((r) => (
                        <li key={r}>
                          <Check />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
          
          <div className={`cases__marquee-group ${isPaused ? "is-paused" : ""}`} aria-hidden="true">
            {MARQUEE_CASES.map((c, idx) => {
              const mediaContent = (
                <>
                  {c.src ? (
                    <Image
                      className="cs-card__img"
                      src={c.src}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 80vw, 40vw"
                      style={{ objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      className="cs-card__img"
                      style={{
                        background: `linear-gradient(150deg, ${c.from}, ${c.to})`,
                      }}
                    />
                  )}
                  <div className="cs-card__eye">
                    <div className="cs-card__eye-circle">
                      <PixelEye />
                    </div>
                  </div>
                </>
              );

              return (
                <article key={`${c.name}-dup-${idx}`} className="cs-card" data-theme={c.theme}>
                  <div 
                    className="cs-card__media"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    {c.href ? (
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: "block", position: "relative", width: "100%", height: "100%" }}
                      >
                        {mediaContent}
                      </a>
                    ) : (
                      mediaContent
                    )}
                  </div>

                  <div className="cs-card__body">
                    <h3 className="cs-card__name">{c.name}</h3>
                    <p className="cs-card__meta">{c.meta}</p>
                    <ul className="cs-card__results">
                      {c.results.map((r) => (
                        <li key={r}>
                          <Check />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
