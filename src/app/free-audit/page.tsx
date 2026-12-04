import type { Metadata } from "next";
import PageHero from "../components/PageHero";
import RoiCalculator from "../components/RoiCalculator";
import HowItWorks from "../components/HowItWorks";
import FaqSection from "../components/FaqSection";
import JsonLd from "../components/JsonLd";
import { FAQS } from "@/content/faqs";
import { faqSchema, pageBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Free Growth Audit & ROI Calculator for Movers — Moverscale",
  description:
    "Run your moving company's numbers with the Moverscale ROI calculator, then request a free growth audit of your Google pay-per-lead advertising.",
  alternates: { canonical: "/free-audit" },
};

export default function FreeAuditPage() {
  return (
    <>
      <JsonLd data={[faqSchema(FAQS), pageBreadcrumbSchema("Free Growth Audit", "/free-audit")]} />
      <PageHero
        title="Get your free growth audit."
        subtitle="See what Google pay-per-lead advertising could mean for your moving company, using your own numbers. Then send them to us and we'll show you where the booked moves are."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Free Growth Audit", href: "/free-audit" },
        ]}
      />
      <RoiCalculator />
      <HowItWorks />
      <FaqSection faqs={FAQS} />
    </>
  );
}
