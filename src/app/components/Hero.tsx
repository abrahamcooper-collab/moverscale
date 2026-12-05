"use client";

import { useEffect, useRef, useState } from "react";
import MoverTruck from "./MoverTruck";
import Link from "next/link";
import { BUSINESS } from "@/content/business";

/* ---- editable copy ----------------------------------------- */
const MARQUEE_PHRASES = ["more calls", "more moves", "more revenue"];
const MARQUEE_REPS = 3; // copies of the phrase set in one half

/* ---- floating cards: scattered across a tall canvas --------
   topVh >= 102 so none are visible at the very top of the page;
   scrolling lifts them up through the pinned stage.

   To use real images: drop files in /public and set `src`, e.g.
   { left: "4%", topVh: 104, w: 300, h: 360, src: "/card-1.jpg" }
   Cards without a `src` render the gradient placeholder.        */
type Card = {
  left: string;
  topVh: number;
  w: number;
  h: number;
  src: string;
  alt: string;
  company: string;
  from: string;
  to: string;
  href?: string;
};

// Owner (2026-12-05): only the two moving-company clients, Prince Asong Moving and Great Movers LLC.
const CARDS: Card[] = [
  // Pair 1: Prince Asong Moving (website left, Google profile right)
  {
    left: "6%",
    topVh: 126,
    w: 520,
    h: 390,
    src: "/websites/prince-asong-moving.jpg",
    alt: "Prince Asong Moving website",
    company: "Prince Asong Moving",
    from: "#1b2632",
    to: "#34424f",
    href: "https://www.princeasongmovingllc.com/",
  },
  {
    left: "52%",
    topVh: 126,
    w: 520,
    h: 390,
    src: "/images/services/LA2.png",
    alt: "Prince Asong Moving Google Business Profile with 113 Google reviews",
    company: "Prince Asong Moving",
    from: "#1b2632",
    to: "#34424f",
    href: "https://www.google.com/search?q=Prince+Asong+Moving",
  },

  // Pair 2: Great Movers LLC (website left, instant quote form right)
  {
    left: "6%",
    topVh: 232,
    w: 520,
    h: 390,
    src: "/websites/great-movers.jpg",
    alt: "Great Movers LLC website",
    company: "Great Movers LLC",
    from: "#1b2632",
    to: "#34424f",
    href: "https://greatmoverllc.com/",
  },
  {
    left: "52%",
    topVh: 232,
    w: 520,
    h: 390,
    src: "/websites/great-movers-quote-form.png",
    alt: "Great Movers LLC instant moving quote form",
    company: "Great Movers LLC",
    from: "#1b2632",
    to: "#34424f",
    href: "https://greatmoverllc.com/instant-quote-form/",
  },
];

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

export default function Hero({ dark }: { dark: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const cardsScrollRef = useRef<HTMLDivElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    const parallax = parallaxRef.current;
    const cardsScroll = cardsScrollRef.current;
    const marqueeInner = marqueeRef.current;
    if (!wrap || !stage || !parallax || !cardsScroll) return;

    // mouse target / current (lerped) and scroll progress (lerped)
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let smoothP = 0;
    let scrolledLatch = false;
    let raf = 0;
    let running = false;

    /* ---- cached values (avoid per-frame getComputedStyle & layout reads) ---- */
    let cachedViewH = window.innerHeight;
    let cachedWrapDist = Math.max(1, wrap.offsetHeight - cachedViewH);
    let cachedTravelPx = 275 * cachedViewH / 100;
    let cachedCardEls = cardsScroll.querySelectorAll<HTMLElement>('.card');
    const updateCachedValues = () => {
      cachedViewH = window.innerHeight;
      cachedWrapDist = Math.max(1, wrap.offsetHeight - cachedViewH);
      const travelVhStyle = getComputedStyle(stage).getPropertyValue('--travel-vh').trim();
      cachedTravelPx = (parseFloat(travelVhStyle) || 275) * cachedViewH / 100;
      cachedCardEls = cardsScroll.querySelectorAll<HTMLElement>('.card');
    };
    // Recompute on resize
    const onResize = () => updateCachedValues();
    window.addEventListener('resize', onResize, { passive: true });
    updateCachedValues();

    /* ---- marquee: moved by this loop, not a CSS animation ----
       It speeds up while the page scrolls. Swapping a running CSS animation's
       duration re-maps its progress and makes the text jump, so instead the
       speed eases between the two rates and the position only ever advances. */
    const MARQUEE_NORMAL_S = 50; // seconds per loop
    const MARQUEE_FAST_S = 22;   // seconds per loop while scrolling
    const SPEED_EASE = 4;        // higher = quicker change of speed
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let loopWidth = 0;           // width of one marquee half, in px
    let marqueeX = 0;
    let marqueeSpeed = 0;        // px per second
    let lastFrame = 0;
    let isScrolling = false;
    let scrollIdleTimer: ReturnType<typeof setTimeout> | null = null;

    const measureMarquee = () => {
      if (!marqueeInner) return;
      loopWidth = marqueeInner.scrollWidth / 2;
      if (loopWidth > 0) {
        marqueeX %= loopWidth;
        if (marqueeSpeed === 0) marqueeSpeed = loopWidth / MARQUEE_NORMAL_S;
      }
    };
    measureMarquee();
    // the text width changes once the web font loads
    document.fonts?.ready.then(measureMarquee).catch(() => {});
    window.addEventListener('resize', measureMarquee, { passive: true });

    const stepMarquee = (now: number) => {
      const dt = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      if (!marqueeInner || reduceMotion || loopWidth <= 0) return;
      const targetSpeed = loopWidth / (isScrolling ? MARQUEE_FAST_S : MARQUEE_NORMAL_S);
      marqueeSpeed += (targetSpeed - marqueeSpeed) * Math.min(1, dt * SPEED_EASE);
      marqueeX = (marqueeX + marqueeSpeed * dt) % loopWidth;
      marqueeInner.style.transform = `translate3d(${(-marqueeX).toFixed(2)}px, 0, 0)`;
    };

    const onScroll = () => {
      isScrolling = true;
      if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
      scrollIdleTimer = setTimeout(() => {
        isScrolling = false;
      }, 150);
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      target.x = (e.clientX - r.left) / r.width - 0.5;
      target.y = (e.clientY - r.top) / r.height - 0.5;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const tick = (now: number) => {
      stepMarquee(now);

      // --- scroll progress 0..1 over the wrapper's scroll length ---
      const rawP = clamp(window.scrollY / cachedWrapDist, 0, 1);
      smoothP += (rawP - smoothP) * 0.2;

      // cards rise upward through the stage
      cardsScroll.style.transform = `translate3d(0, calc(-${smoothP.toFixed(4)} * var(--travel-vh, 275vh)), 0)`;

      // --- per-card opacity: 0.5 at bottom → 1.0 at/above viewport center ---
      const centerY = cachedViewH * 0.45;
      cachedCardEls.forEach((card) => {
        const topVh = parseFloat(card.dataset.topVh || '126');
        const cardVisualY = (topVh / 100) * cachedViewH - smoothP * cachedTravelPx;
        const distBelow = clamp((cardVisualY - centerY) / (cachedViewH * 0.6), 0, 1);
        card.style.opacity = (1 - distBelow * 0.5).toFixed(3);
      });

      // mouse-reactive 3D tilt of the whole track
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      parallax.style.transform = `rotateX(${-current.y * 10}deg) rotateY(${current.x * 10
        }deg) translate3d(${current.x * 36}px, ${current.y * 24}px, 0)`;

      // swap to scroll-to-top + fade chrome once scrolling starts
      const sc = smoothP > 0.03;
      if (sc !== scrolledLatch) {
        scrolledLatch = sc;
        setScrolled(sc);
      }

      if (running) raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastFrame = 0; // don't count the time spent off-screen as one big step
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    // only burn frames while the hero is actually on (or near) screen —
    // once you've scrolled past it the loop idles instead of stealing frames
    const vis = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : stop()),
      { rootMargin: "200px 0px" }
    );
    vis.observe(wrap);

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      vis.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('resize', measureMarquee);
      if (scrollIdleTimer) clearTimeout(scrollIdleTimer);
    };
  }, []);

  // one looping half of the marquee: phrase set repeated, ✦ between items
  const marqueeHalf = (
    <span>
      {Array.from({ length: MARQUEE_REPS }).flatMap((_, r) =>
        MARQUEE_PHRASES.map((phrase, i) => (
          <span key={`${r}-${i}`} style={{ display: "inline-flex" }}>
            {phrase}
            <i className="marquee__star">✦</i>
          </span>
        ))
      )}
    </span>
  );

  const cards = CARDS.map((c, i) => {
    const media = (
      <div className="card__media">
        <img
          className="card__fill"
          src={c.src}
          alt={c.alt}
          style={{ width: "100%", height: "auto", display: "block" }}
        />
      </div>
    );

    return (
      <div
        key={i}
        className={`card card--${i % 2 === 0 ? "ranking" : "calls"}`}
        data-top-vh={String(c.topVh)}
        style={{
          ["--i" as string]: String(i),
          ["--pair-i" as string]: String(Math.floor(i / 2)),
          left: c.left,
          top: `calc(126vh + (${c.topVh - 126}vh * var(--y-spread, 1)))`,
          width: `calc(min(${c.w}px, 42vw) * var(--card-scale, 1))`,
          height: "auto",
        }}
      >
        {c.href ? (
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "block", cursor: "pointer", width: "100%", height: "100%" }}
          >
            {media}
          </a>
        ) : (
          media
        )}
      </div>
    );
  });

  return (
    <div className="hero-wrap" ref={wrapRef}>
      <section
        ref={stageRef}
        className={`hero${dark ? " is-dark" : ""}${scrolled ? " is-scrolled" : ""
          }`}
        aria-label="Moverscale hero"
      >
        {/* ---- nav ---- */}


        {/* ---- top-left intro ---- */}
        <div className="hero__intro">
          <p className="hero__eyebrow">Marketing exclusively for moving companies</p>
          <h1>
            More Calls.
            <br />
            More Moves.
            <br />
            More Revenue.
          </h1>
        </div>

        {/* ---- bottom-center: supporting line + CTAs ---- */}
        <div className="hero__bottom">
          <p className="hero__support">
            Helping moving companies generate direct enquiries through Google
            advertising and high-converting websites.
          </p>
          <div className="hero__cta">
            <Link href="/free-audit" className="hero__btn hero__btn--primary">
              Get Your Free Growth Audit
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
            <button
              type="button"
              className="hero__btn hero__btn--ghost"
              onClick={() => {
                const wrap = wrapRef.current;
                if (!wrap) return;
                const dist = wrap.offsetHeight - window.innerHeight;
                const targetScroll = dist * 0.35;
                window.scrollTo({
                  top: targetScroll,
                  behavior: "smooth",
                });
              }}
            >
              View Results
            </button>
          </div>
          <p className="hero__powered">
            Powered by{" "}
            <a href={BUSINESS.poweredBy.href} target="_blank" rel="noopener">
              Upscalers USA
            </a>
          </p>
        </div>

        {/* ---- giant marquee (deepest) ---- */}
        <div className="hero__marquee" aria-hidden="true">
          <div className="marquee__inner" ref={marqueeRef}>
            {marqueeHalf}
            {marqueeHalf}
          </div>
        </div>

        {/* ---- floating image track ---- */}
        <div className="hero__cards" aria-hidden="true">
          <div className="cards__parallax" ref={parallaxRef}>
            <div className="cards__scroll" ref={cardsScrollRef}>
              {cards}
            </div>
          </div>
        </div>

        {/* ---- central object: animated moving truck ---- */}
        <div className="hero__object">
          <div className="hero__object-inner">
            <MoverTruck />
          </div>
        </div>

        {/* ---- scroll-to-top (shown once scrolling) ---- */}
        <button
          className="hero__top-btn"
          aria-label="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 19V5M6 11l6-6 6 6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </section>
    </div>
  );
}
