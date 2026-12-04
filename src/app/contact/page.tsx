import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Book a Strategy Call — Moverscale",
  description:
    "Book a strategy call with Moverscale about Google pay-per-lead advertising and websites for moving companies. Call (929) 224-2482 or send us your details.",
};

export default function ContactPage() {
  return <ContactClient />;
}
