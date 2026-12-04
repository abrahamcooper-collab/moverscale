"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import PixelEye from "./PixelEye";

/* Home services showcase (stacking scroll cards).
   To use real images, add `src` (file in /public) to a card. */
type SvcCard = {
  src?: string;
  videoSrc?: string;
  from: string;
  to: string;
  tags: string[];
  href?: string;
};
type Service = {
  n: string;
  title: string;
  desc: string;
  theme: "dark" | "purple" | "light";
  cards: SvcCard[];
};

const SERVICES: Service[] = [
  {
    n: "/01",
    title: "Google Local Services Ads",
    theme: "dark",
    desc: "We set up, verify and manage your Google LSA account so your moving company shows at the very top of Google when local customers search for movers.",
    cards: [
      {
        src: "/images/services/IMG_3716.PNG",
        from: "#1c1c22",
        to: "#3a3a44",
        tags: ["LSA", "Setup"],
        href: "https://www.google.com/search?q=Locksmith+in+Twin+Falls%2C+ID&oq=Locksmith+in+Twin+Falls%2C+ID&gs_lcrp=EgZjaHJvbWUyBggAEEUYOdIBCDEwNDdqMGo5qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8"
      },
      { src: "/images/services/IMG_3714.PNG", from: "#2a2a30", to: "#5a5a66", tags: ["Verification", "Calls"] },
    ],
  },
  {
    n: "/02",
    title: "Leads, Reviews & Reporting",
    theme: "purple",
    desc: "We monitor every lead, help you dispute the ones that don't qualify, manage your budget and bids, and report on exactly what your ads delivered.",
    cards: [
      { src: "/images/services/LA2.png", from: "#4a3aa0", to: "#7c5cff", tags: ["Reviews", "Leads"], href: "https://www.google.com/search?q=Prince+Asong+Moving&oq=Prince+Asong+Moving&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIGCAEQRRg8MgYIAhBFGDwyBggDEEUYPNIBCDU4OTVqMGo3qAIAsAIA&sourceid=chrome&source=chrome.ob&ie=UTF-8" },
      { src: "/images/services/LA1.png", from: "#5b49c0", to: "#b6a2ff", tags: ["Disputes", "Reporting"], href: "https://www.google.com/search?q=first+strike+pest+elimination&oq=First+Strike+Pest+Elimination&gs_lcrp=EgZjaHJvbWUqBwgAEAAYgAQyBwgAEAAYgAQyBwgBEAAYgAQyBwgCEAAYgAQyCAgDEAAYFhgeMggIBBAAGBYYHjIICAUQABgWGB4yCAgGEAAYFhgeMg0IBxAAGIYDGIAEGIoFMg0ICBAAGIYDGIAEGIoFMgoICRAAGIAEGKIE0gEIODMzN2owajmoAgCwAgA&sourceid=chrome&source=chrome.ob&ie=UTF-8" },
    ],
  },
  {
    n: "/03",
    title: "Moving Company Websites",
    theme: "light",
    desc: "Fast, modern websites built for movers, designed to turn visitors into quote requests while supporting your Google visibility and local trust.",
    cards: [
      {
        src: "/websites/express_towing.PNG",
        from: "#c9c4ba",
        to: "#efece3",
        tags: ["Design", "Conversions"],
        href: "https://expresstowingcalifornia.com/"
      },
      {
        src: "/websites/life_restoration.PNG",
        from: "#cfd6dd",
        to: "#eef2f6",
        tags: ["Speed", "Leads"],
        href: "https://liferestorationinc.com/"
      },
    ],
  },
  {
    n: "/04",
    title: "Instant Quote Forms",
    theme: "dark",
    desc: "Capture moving quote requests and job bookings 24/7 through website forms that never miss an opportunity, even after hours.",
    cards: [
      {
        videoSrc: "https://ik.imagekit.io/j6u2tyqiv/upscalers/quoteform.mp4",
        from: "#241712",
        to: "#e0853a",
        tags: ["Bookings", "Estimates"],
        href: "https://greatmoverllc.com/instant-quote-form/"
      },
    ],
  },
];

function Card({ card }: { card: SvcCard }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [card.videoSrc]);

  const content = (
    <>
      {card.videoSrc ? (
        <video
          ref={videoRef}
          src={card.videoSrc}
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "contain",
            borderRadius: "inherit",
          }}
        />
      ) : (
        card.src && (
          <>
            <div className="scard__glow-bg" style={{ backgroundImage: `url(${card.src})` }} aria-hidden="true" />
            <Image
              className="scard__img"
              src={card.src}
              alt=""
              fill
              sizes="(max-width: 760px) 90vw, 45vw"
              style={{ objectFit: "contain" }}
            />
          </>
        )
      )}
      <div className="scard__eye">
        <div className="scard__eye-circle">
          <PixelEye />
        </div>
      </div>
      <div className="scard__tags">
        {card.tags.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </>
  );

  return (
    <div
      className="scard"
      style={{
        background: `linear-gradient(150deg, ${card.from}, ${card.to})`,
      }}
    >
      {card.href ? (
        <a
          href={card.href}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "block", position: "relative", width: "100%", height: "100%", color: "inherit" }}
        >
          {content}
        </a>
      ) : (
        content
      )}
    </div>
  );
}

export default function Services() {
  return (
    <section className="services" aria-label="Services">
      {SERVICES.map((s, i) => (
        <article
          key={s.n}
          className="svc"
          data-theme={s.theme}
          style={{ ["--i" as string]: i }}
        >
          <div className="svc__inner">
            <header className="svc__head">
              <h2 className="svc__title">{s.title}</h2>
              <span className="svc__num">{s.n}</span>
            </header>
            <p className="svc__desc">{s.desc}</p>
            <div className="svc__cards">
              {s.cards.map((c, idx) => (
                <Card key={idx} card={c} />
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
