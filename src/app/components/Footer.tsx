"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useScrollReveal } from "../hooks/useScrollReveal";
import BusinessName from "./BusinessName";
import { BUSINESS, formatAddress, mailtoHref, telHref } from "@/content/business";

const NAV: { label: string; href: string; badge?: string }[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About us", href: "/about" },
  { label: "Free Audit", href: "/free-audit" },
  { label: "Book a Call", href: "/contact" },
];

const ECOSYSTEM = BUSINESS.socials;

function Plus() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="footer__plus">
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Footer() {
  const { containerRef, isVisible } = useScrollReveal();
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  /* ── auto-fit wordmark font-size to fill container width exactly ── */
  useEffect(() => {
    const wordmark = wordmarkRef.current;
    const inner = innerRef.current;
    if (!wordmark || !inner) return;

    const fit = () => {
      const containerW = inner.clientWidth;
      // Reset to a massive size so we can measure the natural text width with high precision
      wordmark.style.fontSize = "1000px";
      
      // Use getBoundingClientRect for sub-pixel accuracy.
      // Temporarily remove constraints to get the true, unclipped text width.
      const prevTransform = wordmark.style.transform;
      const prevWidth = wordmark.style.width;
      
      wordmark.style.transform = "none";
      wordmark.style.width = "max-content";
      
      const naturalW = wordmark.getBoundingClientRect().width;
      
      if (naturalW <= 0) {
        wordmark.style.transform = prevTransform;
        wordmark.style.width = prevWidth;
        return;
      }
      
      // Scale up: desired = containerW, natural at 1000px = naturalW
      const fitted = (containerW / naturalW) * 1000;
      wordmark.style.fontSize = `${fitted}px`;
      
      // Restore styles
      wordmark.style.transform = prevTransform;
      wordmark.style.width = prevWidth;
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  /* ── scroll-driven fade-in on wordmark ── */
  useEffect(() => {
    let rafId = 0;

    const handleScroll = () => {
      const footer = containerRef.current;
      const wordmark = wordmarkRef.current;
      if (!footer || !wordmark) return;

      const rect = footer.getBoundingClientRect();
      const viewportH = window.innerHeight;

      const entry = viewportH - rect.top;
      const total = rect.height + viewportH;
      const progress = Math.max(0, Math.min(1, entry / total));

      // Fade in and slide up smoothly as the footer enters the viewport
      const opacity = Math.max(0, Math.min(1, (progress - 0.1) * 2.5));
      const translateY = Math.max(0, 16 * (1 - opacity)); // Starts 16px down and slides to 0
      
      wordmark.style.opacity = `${opacity}`;
      wordmark.style.transform = `translate3d(0, ${translateY}px, 0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [containerRef]);

  return (
    <footer id="site-footer" className="footer" aria-label="Footer" ref={containerRef}>
      <div className="footer__inner" ref={innerRef}>
        {/* giant wordmark — on top like the reference */}
        <div className="footer__wordmark" ref={wordmarkRef}>
          {BUSINESS.wordmark}
        </div>

        {/* 3-column grid below */}
        <div className="footer__grid">
          {/* nav */}
          <nav
            data-index="0"
            className={`footer__card footer__nav reveal-up ${isVisible(0) ? "is-visible" : ""}`.trim()}
            style={{ ["--reveal-delay" as string]: "0s" }}
            aria-label="Footer navigation"
          >
            <div className="footer__nav-links">
              {NAV.map((n, idx) => (
                <Link
                  key={n.label}
                  href={n.href}
                  className="footer__nav-link"
                  style={{ ["--text-delay" as string]: `${0.08 + idx * 0.06}s` }}
                >
                  {n.label}
                  {n.badge && <span className="footer__badge">{n.badge}</span>}
                </Link>
              ))}
            </div>

            <div className="footer__nav-legal-wrap">
              <Link
                href="/privacy"
                className="footer__nav-legal"
                style={{ ["--text-delay" as string]: "0.46s" }}
              >
                Privacy Policy
                <RightArrow />
              </Link>
              <Link
                href="/terms"
                className="footer__nav-legal"
                style={{ ["--text-delay" as string]: "0.52s" }}
              >
                Terms of Service
                <RightArrow />
              </Link>
            </div>
          </nav>

          {/* contact + subscribe */}
          <div
            data-index="1"
            className={`footer__mid reveal-up ${isVisible(1) ? "is-visible" : ""}`.trim()}
            style={{ ["--reveal-delay" as string]: "0.25s" }}
          >
            <a
              href={mailtoHref}
              className="footer__card footer__contact"
              style={{ ["--text-delay" as string]: "0.08s" }}
            >
              <Plus />
              {BUSINESS.email}
            </a>
            <a
              href={telHref}
              className="footer__card footer__contact"
              style={{ ["--text-delay" as string]: "0.16s" }}
            >
              <Plus />
              +1 {BUSINESS.phone.display}
            </a>
            <div
              className="footer__card footer__contact footer__address-card"
              style={{ ["--text-delay" as string]: "0.24s", display: "flex", gap: "10px", alignItems: "flex-start", padding: "20px 24px" }}
            >
              <Plus />
              <div className="footer__address-text" style={{ display: "flex", flexDirection: "column", gap: "12px", width: "100%" }}>
                {BUSINESS.offices.map((office, idx) => (
                  <div
                    key={office.label}
                    className="reveal-item"
                    style={{
                      ["--text-delay" as string]: `${0.28 + idx * 0.08}s`,
                      ...(idx > 0 && { borderTop: "1px solid rgba(199, 244, 91, 0.12)", paddingTop: "12px" }),
                    }}
                  >
                    <strong style={{ display: "block", fontSize: "11px", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--accent-text)", marginBottom: "4px" }}>{office.label}</strong>
                    <span style={{ fontSize: "13.5px", lineHeight: "1.4", opacity: 0.95 }}>{formatAddress(office)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ecosystem */}
          <div
            data-index="2"
            className={`footer__card footer__eco reveal-up ${isVisible(2) ? "is-visible" : ""}`.trim()}
            style={{ ["--reveal-delay" as string]: "0.50s" }}
          >
            <h3 style={{ ["--text-delay" as string]: "0.08s" }}>Ecosystem</h3>
            <ul>
              {ECOSYSTEM.map((e, idx) => (
                <li
                  key={e.label}
                  style={{ ["--text-delay" as string]: `${0.14 + idx * 0.06}s` }}
                >
                  <a href={e.href} target="_blank" rel="noopener noreferrer">
                    {e.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* bottom utility bar: always shown. It sits at the very end of the page, so it can
            never scroll far enough into view to trigger the reveal-up animation. */}
        <div className="footer__utility">
          <p className="footer__credit">
            © {new Date().getFullYear()} <BusinessName />. All rights reserved. An independent marketing
            agency, not affiliated with Google.
          </p>
          <p className="footer__credit">
            Powered by{" "}
            <a href={BUSINESS.poweredBy.href} target="_blank" rel="noopener" style={{ color: "inherit", textDecoration: "underline" }}>
              {BUSINESS.poweredBy.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function RightArrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
