"use client";

import Image from "next/image";
import PageHero from "../components/PageHero";
import SectionHead from "../components/SectionHead";
import VideoTestimonial from "../components/VideoTestimonial";
import CtaBlock from "../components/CtaBlock";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { MOVER_STORIES } from "@/content/portfolio";

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function CaseStudiesClient() {
  const { containerRef: storiesRef, isVisible: isStoryVisible } = useScrollReveal();

  return (
    <>
      <PageHero
        title="Case Studies"
        subtitle="Real Businesses. Real Results. Moving companies we work with, and their owners in their own words."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
        ]}
      />

      {/* ---- moving company clients ---- */}
      <section className="ms-section" aria-label="Moving company clients" ref={storiesRef}>
        <div className="ms-section__inner">
          <SectionHead eyebrow="Moving companies" title="Movers we work with." />

          <div className="story__list">
            {MOVER_STORIES.map((story, i) => (
              <article
                key={story.company}
                data-index={i}
                className={`story reveal-up ${isStoryVisible(i) ? "is-visible" : ""}`.trim()}
              >
                <div className="story__media">
                  {story.video ? (
                    <video src={story.video} autoPlay loop muted playsInline aria-label={`${story.company} website quote form`} />
                  ) : (
                    story.image && (
                      <Image src={story.image} alt={story.imageAlt ?? ""} fill sizes="(max-width: 900px) 92vw, 50vw" style={{ objectFit: "cover", objectPosition: "right top" }} />
                    )
                  )}
                </div>
                <div className="story__body">
                  <span className="story__meta">{story.meta}</span>
                  <h3 className="story__name">{story.company}</h3>
                  <dl className="story__facts">
                    <div>
                      <dt>What we did</dt>
                      <dd>{story.work}</dd>
                    </div>
                    <div>
                      <dt>The evidence</dt>
                      <dd>{story.evidence}</dd>
                    </div>
                  </dl>
                  <a href={story.href} target="_blank" rel="noopener noreferrer" className="story__link">
                    {story.linkLabel}
                    <ArrowIcon />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---- owners in their own words ---- */}
      <VideoTestimonial />

      <CtaBlock />
    </>
  );
}
