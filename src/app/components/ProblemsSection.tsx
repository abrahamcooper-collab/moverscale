"use client";

import SectionHead from "./SectionHead";
import MoveIcon, { type MoveIconName } from "./MoveIcons";
import { useScrollReveal } from "../hooks/useScrollReveal";

// "Problems we solve" — the moving-company pains named in the owner's plan.
const PROBLEMS: { icon: MoveIconName; title: string; text: string }[] = [
  {
    icon: "truck",
    title: "Trucks sitting idle",
    text: "You have the crews and the capacity for more moves, but the enquiries don't come in consistently.",
  },
  {
    icon: "tag",
    title: "Paying for shared leads",
    text: "Lead companies sell the same customer to several movers, so you end up competing on price for every job.",
  },
  {
    icon: "phone",
    title: "Quote shoppers, not bookings",
    text: "The phone rings, people ask for a price, and most of them never book a move.",
  },
  {
    icon: "chart",
    title: "No idea what a move costs you",
    text: "You know your cost per lead, but not what it actually costs to book a move and keep your trucks busy.",
  },
];

export default function ProblemsSection() {
  const { containerRef, isVisible } = useScrollReveal();

  return (
    <section className="ms-section problems" aria-label="Problems we solve" ref={containerRef}>
      <div className="ms-section__inner">
        <SectionHead
          eyebrow="Problems we solve"
          title="Sound familiar?"
          sub="A generic marketing agency talks about leads. A moving industry specialist talks about booked moves, busy trucks and acquisition costs."
        />

        <div className="problems__grid">
          {PROBLEMS.map((problem, i) => (
            <article
              key={problem.title}
              data-index={i}
              className={`problems__card reveal-up ${isVisible(i) ? "is-visible" : ""}`.trim()}
              style={{ ["--reveal-delay" as string]: `${i * 0.08}s` }}
            >
              <MoveIcon name={problem.icon} className="problems__icon" />
              <h3 className="problems__title">{problem.title}</h3>
              <p className="problems__text">{problem.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
