"use client";

import { useId, useState } from "react";
import SectionHead from "./SectionHead";
import type { Faq } from "@/content/faqs";

/** Accordion FAQ. One answer open at a time; the first starts open. */
export default function FaqSection({ faqs }: { faqs: readonly Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="ms-section faq" aria-label="Frequently asked questions">
      <div className="ms-section__inner faq__inner">
        <SectionHead
          eyebrow="FAQs"
          title="Google Local Services Ads, Answered."
          sub="What movers ask us about LSA, with straight answers before you book a call."
        />

        <div className="faq__list">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            const panelId = `${baseId}-panel-${i}`;
            const buttonId = `${baseId}-button-${i}`;
            return (
              <div key={faq.question} className={`faq__item${isOpen ? " is-open" : ""}`}>
                <h3 className="faq__q">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq__plus" aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={buttonId} className="faq__a" hidden={!isOpen}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
