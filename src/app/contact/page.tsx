import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Moverscale — Free Google LSA Audit for Movers",
  description:
    "Contact Moverscale for a free Google Local Services Ads audit or a new moving company website. Call (929) 224-2482 or send us your details.",
};

export default function ContactPage() {
  return <ContactClient />;
}
