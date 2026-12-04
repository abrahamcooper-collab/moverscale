/**
 * Client work shown on /portfolio, /case-studies and the homepage website
 * previews. Every entry is a real client and an asset already in /public or
 * listed in business-info.md; the owner chose to keep the template's
 * (non-mover) client media until mover-specific results arrive.
 */

export type WebsiteProject = {
  name: string;
  meta: string;
  /** Screenshot in /public. */
  image?: string;
  /** Screen recording, used when there is no screenshot. */
  video?: string;
  href: string;
  highlights: string[];
  /** Mover clients are listed first. */
  isMover: boolean;
};

export const WEBSITES: WebsiteProject[] = [
  {
    name: "Great Movers LLC",
    meta: "Moving Company",
    video: "https://ik.imagekit.io/j6u2tyqiv/upscalers/quoteform.mp4",
    href: "https://greatmoverllc.com/instant-quote-form/",
    highlights: ["Instant moving quote form", "Bookings captured 24/7", "Built for movers"],
    isMover: true,
  },
  {
    name: "Life Restoration Inc.",
    meta: "Roofing & Siding — Roosevelt, NY",
    image: "/websites/life_restoration.PNG",
    href: "https://liferestorationinc.com/",
    highlights: ["Increased local visibility", "More inbound calls", "Stronger Google Maps presence"],
    isMover: false,
  },
  {
    name: "Louisville Auto Glass and Tint",
    meta: "Auto Glass Replacement — Louisville, KY",
    image: "/websites/louisville.PNG",
    href: "https://louisvilleautoglassandtint.com",
    highlights: ["Higher local rankings", "More leads from Google", "Improved GBP visibility"],
    isMover: false,
  },
  {
    name: "Express Towing",
    meta: "Towing Company — California",
    image: "/websites/express_towing.PNG",
    href: "https://expresstowingcalifornia.com",
    highlights: ["Increased search visibility", "More local calls", "Better trust signals"],
    isMover: false,
  },
  {
    name: "Tree Maniac Tree Service Inc.",
    meta: "Tree Service — Fresno, CA",
    image: "/websites/treemaniac.PNG",
    href: "https://treemaniac.com",
    highlights: ["More inbound leads", "Better Google Maps reach", "Increased lead consistency"],
    isMover: false,
  },
];

/** Verified campaign screenshots: a Google ranking and the calls it produced. */
export type CampaignResult = {
  company: string;
  meta: string;
  ranking: { src: string; href?: string };
  calls: { src: string };
};

export const CAMPAIGN_RESULTS: CampaignResult[] = [
  {
    company: "Express Towing",
    meta: "Towing — Pleasanton, CA",
    ranking: {
      src: "/images/image_Cards/EXPRESS_TOWING_RANKING.PNG",
      href: "https://www.google.com/search?q=Towing+in+Pleasanton",
    },
    calls: { src: "/images/image_Cards/EXPRESS_TOWING_CALLS.PNG" },
  },
  {
    company: "Life Restoration Inc.",
    meta: "Siding — Roosevelt, NY",
    ranking: {
      src: "/images/image_Cards/LIFE_RESTORATION_RANKING.PNG",
      href: "https://www.google.com/search?q=Siding+in+Roosevelt+NY",
    },
    calls: { src: "/images/image_Cards/LIFE_RESTORATION_CALLS.PNG" },
  },
  {
    company: "Zero Gravity",
    meta: "Car Detailing — Sylvan Lake, MI",
    ranking: {
      src: "/images/image_Cards/ZERO_GRAVITY_RANKING.PNG",
      href: "https://www.google.com/search?q=Car+Detailing+in+Sylvan+Lake+Michigan",
    },
    calls: { src: "/images/image_Cards/ZERO_GRAVITY_CALLS.PNG" },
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
