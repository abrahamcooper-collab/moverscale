/**
 * Moverscale business facts — the single source of truth for name, contact
 * details, offices, hours and links. Every fact here comes from
 * business-info.md; components import these values instead of hard-coding them.
 */

export type Office = {
  label: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

/** Production origin. Override with NEXT_PUBLIC_SITE_URL once the domain is confirmed. */
// TODO(owner): moverscale.com is an unconfirmed placeholder (see business-info.md → Open questions).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://moverscale.com";

export const BUSINESS = {
  name: "Moverscale",
  /** Lower-case wordmark used by the header logo and giant footer text (template style). */
  wordmark: "moverscale",
  description:
    "Moverscale helps moving companies generate more direct customer enquiries and booked moves with Google Local Services Ads management and high-converting websites.",
  siteUrl: SITE_URL,
  phone: {
    display: "(929) 224-2482",
    e164: "+19292242482",
  },
  email: "support@businessupscalersllc.com",
  offices: [
    {
      label: "New York Office",
      street: "2442 Brigham Street Fl 2",
      city: "Brooklyn",
      region: "NY",
      postalCode: "11235",
      country: "US",
    },
    {
      label: "New Jersey Office",
      street: "32 Morningside Ave",
      city: "South River",
      region: "NJ",
      postalCode: "08882",
      country: "US",
    },
  ] satisfies Office[],
  hours: {
    display: "Mon - Fri, 9:00 AM - 6:00 PM EST",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  /** Owner's choice: Moverscale uses the Upscalers Google Business Profile. */
  gbpUrl: "https://share.google/bYW6f3TWp3gqtKD0L",
  socials: [
    { label: "Google Business", href: "https://share.google/bYW6f3TWp3gqtKD0L" },
    { label: "Instagram", href: "https://www.instagram.com/upscalers.us" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/upscalersny/" },
    { label: "Facebook", href: "https://web.facebook.com/businessupscalersllc" },
    { label: "YouTube", href: "https://www.youtube.com/@upscalers.newyork" },
  ],
  poweredBy: { label: "Upscalers.us", href: "https://upscalers.us" },
} as const;

export const telHref = `tel:${BUSINESS.phone.e164}`;
export const mailtoHref = `mailto:${BUSINESS.email}`;

export function formatAddress(office: Office): string {
  return `${office.street}, ${office.city}, ${office.region} ${office.postalCode}, USA`;
}
