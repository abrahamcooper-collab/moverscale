import type { Metadata } from "next";
import ServicesHub from "./ServicesHubClient";

export const metadata: Metadata = {
  title: "Our Services — Moverscale | Google LSA & Websites for Movers",
  description:
    "Moverscale services for moving companies: Google Local Services Ads management and high-converting moving company website design.",
};

export default function ServicesPage() {
  return <ServicesHub />;
}
