"use client";

import Link from "next/link";
import SectionHead from "./SectionHead";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { AD_SPEND_NOTE, type PricePackage } from "@/content/pricing";

/** Service packages with their price ranges (owner's plan). */
export default function Pricing({
  packages,
  title = "Simple, separate pricing.",
}: {
  packages: readonly PricePackage[];
  title?: string;
}) {
  const { containerRef, isVisible } = useScrollReveal();

  return (
    <section className="ms-section pricing" aria-label="Pricing" ref={containerRef}>
      <div className="ms-section__inner">
        <SectionHead eyebrow="Pricing" title={title} sub={AD_SPEND_NOTE} />

        <div className={`pricing__grid pricing__grid--${packages.length}`}>
          {packages.map((pkg, i) => (
            <article
              key={pkg.id}
              data-index={i}
              className={`pricing__card reveal-up ${isVisible(i) ? "is-visible" : ""}`.trim()}
              style={{ ["--reveal-delay" as string]: `${i * 0.1}s` }}
            >
              <span className="pricing__n">/{pkg.number}</span>
              <h3 className="pricing__name">{pkg.name}</h3>
              <p className="pricing__price">
                {pkg.price}
                {pkg.unit && <span className="pricing__unit">{pkg.unit}</span>}
              </p>
              <p className="pricing__billing">{pkg.billing}</p>
              <p className="pricing__desc">{pkg.description}</p>
              <Link href="/free-audit" className="pricing__btn">
                Get a custom quote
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
            </article>
          ))}
        </div>

        <p className="pricing__footnote">
          Final pricing depends on your service area and scope, and is confirmed on your strategy call.
        </p>
      </div>
    </section>
  );
}
