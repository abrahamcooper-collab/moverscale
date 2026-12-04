import Hero from "./components/Hero";
import ClientStrip from "./components/ClientStrip";
import VideoTestimonial from "./components/VideoTestimonial";
import ProblemsSection from "./components/ProblemsSection";
import Services from "./components/Services";
import KeywordsMarquee from "./components/KeywordsMarquee";
import CaseStudies from "./components/CaseStudies";
import StatsCards from "./components/StatsCards";
import HowItWorks from "./components/HowItWorks";
import RoiCalculator from "./components/RoiCalculator";
import FaqSection from "./components/FaqSection";
import About from "./components/About";
import CtaBlock from "./components/CtaBlock";
import JsonLd from "./components/JsonLd";
import { FAQS } from "@/content/faqs";
import { faqSchema } from "@/lib/schema";

/* Section order follows the owner's website plan: hero → client proof →
   results → testimonials → problems → services → website previews →
   how it works → ROI calculator (quote form) → FAQs → book a call. */
export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />
      <Hero dark={false} />
      <ClientStrip />
      <VideoTestimonial />
      <ProblemsSection />
      <Services />
      <KeywordsMarquee />
      <CaseStudies />
      <StatsCards />
      <HowItWorks />
      <RoiCalculator />
      <FaqSection faqs={FAQS} />
      <About />
      <CtaBlock />
    </>
  );
}
