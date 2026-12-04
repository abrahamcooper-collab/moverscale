import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";
import JsonLd from "../components/JsonLd";
import { pageBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Website Portfolio — Moverscale | Websites for Moving Companies",
  description:
    "Websites built by Moverscale: fast, mobile-first sites with instant quote forms that turn visitors into booked moves.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <JsonLd data={pageBreadcrumbSchema("Website Portfolio", "/portfolio")} />
      <PortfolioClient />
    </>
  );
}
