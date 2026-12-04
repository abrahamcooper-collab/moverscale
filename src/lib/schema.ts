/**
 * JSON-LD builders. Everything is derived from src/content so the business
 * name, phone and URLs exist in one place. Fields without real data are omitted.
 */
import { BUSINESS } from "@/content/business";
import { SERVICES, serviceHref, type Service } from "@/content/services";
import type { Faq } from "@/content/faqs";

const BUSINESS_ID = `${BUSINESS.siteUrl}/#business`;
const absolute = (path: string) => new URL(path, BUSINESS.siteUrl).toString();

export function businessSchema() {
  return {
    "@context": "https://schema.org",
    // A marketing agency for movers, not a mover itself, so not MovingCompany.
    "@type": "ProfessionalService",
    "@id": BUSINESS_ID,
    name: BUSINESS.name,
    description: BUSINESS.description,
    url: BUSINESS.siteUrl,
    logo: absolute("/moverscale-icon.svg"),
    telephone: BUSINESS.phone.e164,
    email: BUSINESS.email,
    address: BUSINESS.offices.map((office) => ({
      "@type": "PostalAddress",
      streetAddress: office.street,
      addressLocality: office.city,
      addressRegion: office.region,
      postalCode: office.postalCode,
      addressCountry: office.country,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: BUSINESS.hours.days,
        opens: BUSINESS.hours.opens,
        closes: BUSINESS.hours.closes,
      },
    ],
    areaServed: { "@type": "Country", name: "United States" },
    hasMap: BUSINESS.gbpUrl,
    sameAs: BUSINESS.socials.map((social) => social.href),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: service.name, url: absolute(serviceHref(service)) },
      })),
    },
  };
}

/** FAQPage for a page whose FAQs are visible on it. */
export function faqSchema(faqs: readonly Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

/** BreadcrumbList for a top-level page (Home → page). */
export function pageBreadcrumbSchema(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
      { "@type": "ListItem", position: 2, name, item: absolute(path) },
    ],
  };
}

export function serviceSchema(service: Service) {
  const url = absolute(serviceHref(service));
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.name,
      serviceType: service.name,
      description: service.metaDescription,
      url,
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "Country", name: "United States" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absolute("/") },
        { "@type": "ListItem", position: 2, name: "Services", item: absolute("/services") },
        { "@type": "ListItem", position: 3, name: service.name, item: url },
      ],
    },
  ];
}
