/**
 * Client work shown on /portfolio, /case-studies and the homepage website
 * previews. Owner (2026-12-05): show only the two moving-company clients,
 * Prince Asong Moving and Great Movers LLC. Screenshots are of their live
 * websites (captured 2026-12-05) and Prince Asong's Google Business Profile.
 */

export type WebsiteProject = {
  name: string;
  meta: string;
  /** Screenshot in /public. */
  image: string;
  href: string;
  highlights: string[];
};

export const WEBSITES: WebsiteProject[] = [
  {
    name: "Prince Asong Moving",
    meta: "Moving Company — Washington, DC area",
    image: "/websites/prince-asong-moving.jpg",
    href: "https://www.princeasongmovingllc.com/",
    highlights: ["Online estimate requests", "24/7 service, front and center", "Pages for every service area"],
  },
  {
    name: "Great Movers LLC",
    meta: "Moving Company — Greenbelt, MD",
    image: "/websites/great-movers.jpg",
    href: "https://greatmoverllc.com/",
    highlights: ["Instant moving quote form", "Bookings captured 24/7", "Built for movers"],
  },
];

/** Moving-company client stories, in the plan's Problem → Strategy → Evidence format. */
export type MoverStory = {
  company: string;
  meta: string;
  work: string;
  evidence: string;
  image?: string;
  imageAlt?: string;
  video?: string;
  href: string;
  linkLabel: string;
};

export const MOVER_STORIES: MoverStory[] = [
  {
    company: "Prince Asong Moving",
    meta: "Moving Company — Washington, DC area",
    work: "Website and Google presence for a local moving company.",
    evidence: "4.6★ from 113 Google reviews and 125 customer interactions on their Google Business Profile.",
    image: "/images/services/LA2.png",
    imageAlt: "Prince Asong Moving's Google Business Profile showing a 4.6 rating from 113 Google reviews",
    href: "https://www.google.com/search?q=Prince+Asong+Moving",
    linkLabel: "See them on Google",
  },
  {
    company: "Great Movers LLC",
    meta: "Moving Company",
    work: "A moving-company website with an instant quote form that prices and books moves around the clock.",
    evidence: "Customers get an instant quote and can book online, even after hours.",
    video: "https://ik.imagekit.io/j6u2tyqiv/upscalers/quoteform.mp4",
    href: "https://greatmoverllc.com/instant-quote-form/",
    linkLabel: "Try their quote form",
  },
];
