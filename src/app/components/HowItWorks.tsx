"use client";

import SectionHead from "./SectionHead";
import MoveIcon, { type MoveIconName } from "./MoveIcons";
import { useScrollReveal } from "../hooks/useScrollReveal";

// "How we grow your business" — Audit → Launch → Scale, from the owner's plan.
const STEPS: { n: string; icon: MoveIconName; title: string; lead: string; text: string }[] = [
  {
    n: "01",
    icon: "search",
    title: "Audit",
    lead: "Identify missed opportunities.",
    text: "We search for movers in your area, see who is advertising, where you show up, and what each booked move could cost you.",
  },
  {
    n: "02",
    icon: "rocket",
    title: "Launch",
    lead: "Build and optimize your campaigns.",
    text: "We set up your Google pay-per-lead campaign, verification, service areas and job types, and your website if you need one.",
  },
  {
    n: "03",
    icon: "chart",
    title: "Scale",
    lead: "Improve performance using real data.",
    text: "We track spend, leads and booked moves every month, cut what doesn't book, and grow what does.",
  },
];

export default function HowItWorks() {
  const { containerRef, isVisible } = useScrollReveal();

  return (
    <section className="ms-section process" aria-label="How it works" ref={containerRef}>
      <div className="ms-section__inner">
        <SectionHead eyebrow="How it works" title="How we grow your business." />

        {/* the route: a small truck drives along the dashed line once the steps reveal */}
        <div
          data-index={0}
          className={`process__route reveal-up ${isVisible(0) ? "is-visible" : ""}`.trim()}
          aria-hidden="true"
        >
          <span className="process__road" />
          <MoveIcon name="truck" className="process__truck" />
        </div>

        <ol className="process__steps">
          {STEPS.map((step, i) => (
            <li
              key={step.n}
              data-index={i + 1}
              className={`process__step reveal-up ${isVisible(i + 1) ? "is-visible" : ""}`.trim()}
              style={{ ["--reveal-delay" as string]: `${0.1 + i * 0.12}s` }}
            >
              <div className="process__step-top">
                <span className="process__n">{step.n}</span>
                <MoveIcon name={step.icon} className="process__icon" />
              </div>
              <h3 className="process__title">{step.title}</h3>
              <p className="process__lead">{step.lead}</p>
              <p className="process__text">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
