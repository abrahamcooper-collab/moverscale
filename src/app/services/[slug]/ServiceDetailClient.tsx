"use client";

import React, { useState } from "react";
import Image from "next/image";
import PageHero from "../../components/PageHero";
import CtaBlock from "../../components/CtaBlock";
import Pricing from "../../components/Pricing";
import { packagesForService } from "@/content/pricing";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { getService, serviceHref } from "@/content/services";

/**
 * Service detail layout (the template's service page): alternating text/visual
 * rows. Takes the slug rather than the service object so the server page only
 * passes a string; the route guarantees the slug exists before rendering.
 */
export default function ServiceDetailClient({ slug }: { slug: string }) {
  const service = getService(slug);
  const { containerRef, isVisible } = useScrollReveal();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent, index: number) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) / 15;
    const y = (e.clientY - (rect.top + rect.height / 2)) / 15;
    setMouseOffset({ x, y });
    setHoveredIdx(index);
  };

  const handleMouseLeave = () => {
    setMouseOffset({ x: 0, y: 0 });
    setHoveredIdx(null);
  };

  if (!service) return null;

  return (
    <>
      <PageHero
        title={service.name}
        subtitle={service.heroSubtitle}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.menuLabel, href: serviceHref(service) },
        ]}
      />

      <section className="service-detail" ref={containerRef}>
        {service.features.map((svc, i) => (
          <div
            key={svc.id}
            data-index={i}
            className={`service-detail__row service-detail__row--${i % 2 === 0 ? "left" : "right"} reveal-up ${isVisible(i) ? "is-visible" : ""}`.trim()}
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="service-detail__text">
              <span className="service-detail__number">/{String(i + 1).padStart(2, "0")}</span>
              <h2 className="service-detail__title">{svc.title}</h2>
              <p className="service-detail__desc">{svc.description}</p>
              <ul className="service-detail__benefits">
                {svc.benefits.map((b) => (
                  <li key={b}>
                    <CheckIcon />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div 
              className="service-detail__visual"
              onMouseMove={(e) => handleMouseMove(e, i)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="service-detail__glow" />
              <Image
                src={svc.image}
                alt={svc.title}
                width={360}
                height={360}
                style={{ 
                  objectFit: "contain", 
                  zIndex: 2,
                  transform: hoveredIdx === i
                    ? `translate3d(${mouseOffset.x}px, ${mouseOffset.y}px, 0) rotateY(${mouseOffset.x * 0.4}deg) rotateX(${-mouseOffset.y * 0.4}deg) scale(1.05)`
                    : "translate3d(0,0,0) scale(1)",
                  transition: hoveredIdx === i ? "none" : "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)"
                }}
              />
            </div>
          </div>
        ))}
      </section>

      <Pricing packages={packagesForService(service.slug)} title={`${service.menuLabel} pricing.`} />

      <CtaBlock />
    </>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="service-detail__check" aria-hidden="true">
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
