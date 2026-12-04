"use client";

import Link from "next/link";
import PageHero from "../components/PageHero";
import CtaBlock from "../components/CtaBlock";
import Pricing from "../components/Pricing";
import { PACKAGES } from "@/content/pricing";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { SERVICES, serviceHref } from "@/content/services";

type HubCard = {
  title: string;
  href: string;
  theme: "purple" | "dark" | "light";
  description: string;
  tags: readonly string[];
};

const CATEGORIES: HubCard[] = [
  ...SERVICES.map((service) => ({
    title: service.name,
    href: serviceHref(service),
    theme: service.hubTheme,
    description: service.hubDescription,
    tags: service.hubTags,
  })),
  {
    // Owner section: "How These Two Services Work Together".
    title: "Better Together",
    href: "/free-audit",
    theme: "light",
    description:
      "Local Services Ads put your phone number at the top of Google; your website wins the customers who want to look closer. Run both and every search becomes a chance to book a move.",
    tags: ["LSA", "Website", "One System"],
  },
];

export default function ServicesHub() {
  const { containerRef, isVisible } = useScrollReveal();

  return (
    <>
      <PageHero
        title="Our Services"
        subtitle="Everything a moving company needs to get found on Google, win more leads, and book more moves."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      <section className="services-hub" ref={containerRef}>
        <div className="services-hub__grid">
          {CATEGORIES.map((cat, i) => (
            <Link
              key={cat.title}
              href={cat.href}
              data-index={i}
              className={`services-hub__card services-hub__card--${cat.theme} reveal-up ${isVisible(i) ? "is-visible" : ""}`.trim()}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <span className="services-hub__card-number">/{String(i + 1).padStart(2, "0")}</span>
              <h2 className="services-hub__card-title">{cat.title}</h2>
              <p className="services-hub__card-desc">{cat.description}</p>
              <div className="services-hub__card-tags">
                {cat.tags.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              <span className="services-hub__card-arrow" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M7 17 17 7M9 7h8v8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Pricing packages={PACKAGES} />

      <CtaBlock />
    </>
  );
}
