import type { Metadata } from "next";
import CaseStudiesClient from "./CaseStudiesClient";
import JsonLd from "../components/JsonLd";
import { pageBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Case Studies — Moverscale | Results for Moving Companies",
  description:
    "Moverscale case studies: moving company clients, owner video testimonials and verified Google ranking and call results.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={pageBreadcrumbSchema("Case Studies", "/case-studies")} />
      <CaseStudiesClient />
    </>
  );
}
