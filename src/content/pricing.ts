/**
 * Service packages and price ranges from the owner's website plan
 * (ChatGPT chat, "Service packaging and pricing"; recorded in business-info.md).
 * Owner's instruction on 2026-12-04: show the prices the chat shows.
 */

export type PricePackage = {
  id: string;
  number: string;
  name: string;
  price: string;
  /** Optional suffix printed small after the price, e.g. "/mo". */
  unit?: string;
  /** "one-time" or "per month" — printed under the price. */
  billing: string;
  description: string;
  /** Service page this package belongs to (src/content/services.ts slug). */
  serviceSlug: string;
};

export const PACKAGES: PricePackage[] = [
  {
    id: "launch",
    number: "01",
    name: "Campaign Launch",
    price: "$299–$599",
    billing: "One-time setup",
    description:
      "Eligibility assessment, verification assistance, campaign configuration, service-area targeting and initial launch.",
    serviceSlug: "google-local-services-ads",
  },
  {
    id: "management",
    number: "02",
    name: "Campaign Management",
    price: "$299–$599",
    unit: "/mo",
    billing: "Monthly management",
    description:
      "Monitoring, optimization, budget management, lead performance review and monthly reporting.",
    serviceSlug: "google-local-services-ads",
  },
  {
    id: "website",
    number: "03",
    name: "Website Development",
    price: "$799–$1,999",
    billing: "One-time development",
    description:
      "Custom moving-company website, mobile optimization, quote forms, analytics and conversion tracking.",
    serviceSlug: "moving-company-website-design",
  },
];

export const AD_SPEND_NOTE =
  "Your Google advertising budget is always separate from our fees. You pay Google directly and keep ownership of your Google accounts.";

export function packagesForService(slug: string): PricePackage[] {
  return PACKAGES.filter((pkg) => pkg.serviceSlug === slug);
}
