/**
 * Moverscale services — drives the header menu, the /services hub, the
 * /services/[slug] detail pages, the contact form's service list and the
 * Service schema. The two services and the LSA feature list come from
 * business-info.md; the descriptive copy is drafted for the owner's review.
 */

export type ServiceFeature = {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  image: string;
};

export type Service = {
  slug: string;
  name: string;
  /** Shorter label for the menu. */
  menuLabel: string;
  hubTheme: "purple" | "dark" | "light";
  hubDescription: string;
  hubTags: string[];
  heroSubtitle: string;
  metaTitle: string;
  metaDescription: string;
  features: ServiceFeature[];
};

export const SERVICES: Service[] = [
  {
    slug: "google-local-services-ads",
    name: "Movers Google Local Services Ads Management",
    menuLabel: "Google LSA Management",
    hubTheme: "purple",
    hubDescription:
      "Show up at the very top of Google when people search for movers. We set up, verify and manage your Local Services Ads so you pay for real leads, not clicks.",
    hubTags: ["LSA Setup", "Verification", "Bidding", "Reporting"],
    heroSubtitle:
      "We set up, verify and manage your Google Local Services Ads so your moving company is the first call customers make.",
    metaTitle: "Google Local Services Ads for Movers — Moverscale",
    metaDescription:
      "Google Local Services Ads management for moving companies: account setup, business verification, service areas, job types, budget and bidding, lead disputes and reporting.",
    features: [
      {
        id: "setup",
        title: "LSA Account Setup & Verification",
        image: "/images/svc_3d_gbp.png",
        description:
          "Local Services Ads sit above every other result on Google. We build your LSA account the right way from day one and guide you through Google's business verification, so your moving company goes live without the back-and-forth.",
        benefits: [
          "LSA account setup & configuration",
          "Business verification assistance",
          "Business details and hours set up correctly",
          "Profile ready to win the customer's first call",
        ],
      },
      {
        id: "targeting",
        title: "Service Areas & Job Types",
        image: "/images/stat_3d_globe_v4.png",
        description:
          "Your ads should only show where your trucks actually go, for the moves you actually want. We map your service area and configure every moving job type so your budget goes to leads you can book.",
        benefits: [
          "Service area optimization",
          "Service & job type configuration",
          "Local, long-distance and specialty moves set up separately",
          "No spend on areas or jobs you don't serve",
        ],
      },
      {
        id: "leads",
        title: "Budget, Bidding & Lead Management",
        image: "/images/stat_3d_phone_v4.png",
        description:
          "Every lead costs money, so every lead gets checked. We manage your weekly budget and bids, monitor incoming leads, and help you dispute the ones that don't qualify.",
        benefits: [
          "Budget & bidding management",
          "Lead monitoring",
          "Dispute assistance for invalid leads",
          "Spend matched to your crew's capacity",
        ],
      },
      {
        id: "optimization",
        title: "Optimization, Management & Reporting",
        image: "/images/svc_3d_app.png",
        description:
          "LSA is never set-and-forget. We keep improving your campaign, manage the account for you month after month, and report on exactly what your ads delivered.",
        benefits: [
          "Campaign performance optimization",
          "Ongoing account management",
          "Clear performance reporting",
          "One team accountable for results",
        ],
      },
    ],
  },
  {
    slug: "moving-company-website-design",
    name: "Moving Company Website Design",
    menuLabel: "Moving Company Websites",
    hubTheme: "dark",
    hubDescription:
      "Fast, modern websites built only for movers, with instant quote forms that turn visitors into booked moves, day or night.",
    hubTags: ["Web Design", "Quote Forms", "Mobile", "Speed"],
    heroSubtitle:
      "Websites built for moving companies: fast, mobile-first, and designed to turn every visit into a quote request.",
    metaTitle: "Moving Company Website Design — Moverscale",
    metaDescription:
      "High-converting website design for moving companies, with instant moving quote forms, mobile-first layouts and pages built to support your Google Local Services Ads.",
    features: [
      {
        id: "websites",
        title: "Custom Moving Company Websites",
        image: "/images/svc_3d_web.png",
        description:
          "Your website is where customers decide whether to trust you with everything they own. We design clean, modern sites that show your crew, your trucks and your reviews, and make the next step obvious.",
        benefits: [
          "Designed only for moving companies",
          "Clear calls to action on every page",
          "Your services and areas explained simply",
          "Trust signals front and center",
        ],
      },
      {
        id: "quote-forms",
        title: "Instant Quote & Booking Forms",
        image: "/images/svc_3d_custom.png",
        description:
          "People plan moves at night and on weekends. Online quote and booking forms capture move details and contact info whenever customers are ready, so no lead waits until Monday.",
        benefits: [
          "Online estimate and booking forms",
          "Captures leads 24/7, even after hours",
          "Collects the move details you need to quote",
          "Requests delivered straight to your inbox",
        ],
      },
      {
        id: "performance",
        title: "Fast, Mobile-First & LSA-Ready",
        image: "/images/svc_3d_software.png",
        description:
          "Most moving searches happen on a phone. We build sites that load fast on mobile and match your Google Local Services Ads, so the customer who finds you on Google sees the same trusted business on your site.",
        benefits: [
          "Mobile-first, fast-loading pages",
          "Consistent with your LSA and Google profile",
          "Built to support local search visibility",
          "Easy to update as your company grows",
        ],
      },
    ],
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((service) => service.slug === slug);
}

export function serviceHref(service: Service): string {
  return `/services/${service.slug}`;
}
