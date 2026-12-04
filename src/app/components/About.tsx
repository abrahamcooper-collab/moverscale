"use client";

import Link from "next/link";
import { useScrollReveal } from "../hooks/useScrollReveal";
import ScrollRevealText from "./ScrollRevealText";
import BusinessName from "./BusinessName";

// Owner copy: "Why Choose Mover Scale?"
export default function About() {
  const { containerRef, isVisible } = useScrollReveal();

  return (
    <section className="about" aria-label="Why choose Moverscale" ref={containerRef}>
      <div className="about__inner">
        <h2 className="about__title">
          <ScrollRevealText text="Why Moverscale?" />
        </h2>

        <div className="about__content">
          <p 
            data-index="1" 
            className={`about__lead reveal-up ${isVisible(1) ? "is-visible" : ""}`.trim()}
            style={{ animationDelay: "0.3s" }}
          >
            We understand the moving business. Unlike general agencies offering
            dozens of unrelated services, we focus on the moving industry.
          </p>
          <p 
            data-index="2" 
            className={`about__text reveal-up ${isVisible(2) ? "is-visible" : ""}`.trim()}
            style={{ animationDelay: "0.6s" }}
          >
            <BusinessName /> has one focus: more booked moves for moving
            companies. From Google Local Services Ads to high-converting
            websites, every system we build is designed to keep your trucks
            on the road.
          </p>
          <Link 
            href="/about"
            data-index="3" 
            className={`about__btn reveal-up ${isVisible(3) ? "is-visible" : ""}`.trim()}
            style={{ animationDelay: "0.9s" }}
          >
            More About Us
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M7 17 17 7M9 7h8v8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
