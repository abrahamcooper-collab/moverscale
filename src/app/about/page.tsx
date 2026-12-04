import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About Moverscale — Built Only for Moving Companies",
  description:
    "Moverscale is a growth team that works only with moving companies, running Google Local Services Ads and building websites that turn searches into booked moves.",
};

export default function AboutPage() {
  return <AboutClient />;
}
