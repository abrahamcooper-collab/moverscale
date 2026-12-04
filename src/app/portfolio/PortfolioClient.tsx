"use client";

import Image from "next/image";
import PageHero from "../components/PageHero";
import CtaBlock from "../components/CtaBlock";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { WEBSITES } from "@/content/portfolio";

export default function PortfolioClient() {
  const { containerRef, isVisible } = useScrollReveal();

  return (
    <>
      <PageHero
        title="Website Portfolio"
        subtitle="Websites built to book more moves: fast, mobile-first, and made to turn visitors into quote requests."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Website Portfolio", href: "/portfolio" },
        ]}
      />

      <section className="ms-section" aria-label="Websites we have built" ref={containerRef}>
        <div className="ms-section__inner portfolio__grid">
          {WEBSITES.map((site, i) => (
            <a
              key={site.name}
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              data-index={i}
              className={`portfolio__card reveal-up ${isVisible(i) ? "is-visible" : ""}`.trim()}
              style={{ ["--reveal-delay" as string]: `${(i % 2) * 0.1}s` }}
            >
              <div className="portfolio__media">
                {site.video ? (
                  <video src={site.video} autoPlay loop muted playsInline aria-label={`${site.name} website`} />
                ) : (
                  site.image && (
                    <Image src={site.image} alt={`${site.name} website`} fill sizes="(max-width: 900px) 92vw, 46vw" style={{ objectFit: "cover", objectPosition: "top" }} />
                  )
                )}
                {site.isMover && <span className="portfolio__badge">Moving company</span>}
              </div>
              <div className="portfolio__body">
                <div>
                  <h2 className="portfolio__name">{site.name}</h2>
                  <p className="portfolio__meta">{site.meta}</p>
                </div>
                <span className="portfolio__visit">
                  Visit site
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
              <ul className="portfolio__tags">
                {site.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </section>

      <CtaBlock />
    </>
  );
}
