"use client";

import { useMemo, useState, type FormEvent } from "react";
import SectionHead from "./SectionHead";
import MoveIcon from "./MoveIcons";
import { BUSINESS, telHref } from "@/content/business";
import {
  ROI_DEFAULTS,
  ROI_DISCLAIMER,
  ROI_LIMITS,
  calculateRoi,
  formatPercent,
  formatUsd,
  type RoiInputs,
} from "@/content/roi";
import { sendToInbox } from "@/lib/formsubmit";

/**
 * The quotation form: the Moving Company ROI Calculator from the owner's plan,
 * followed by a free-growth-audit request that sends the prospect's numbers and
 * contact details to the Moverscale inbox.
 */

type MoneyField = "adBudget" | "costPerLead" | "jobValue" | "managementFee";
type RateField = "bookingRate" | "margin";

const MONEY_FIELDS: { id: MoneyField; label: string; step: number }[] = [
  { id: "adBudget", label: "Monthly ad budget", step: 50 },
  { id: "costPerLead", label: "Estimated cost per lead", step: 1 },
  { id: "jobValue", label: "Average job value", step: 25 },
  { id: "managementFee", label: "Monthly management fee", step: 25 },
];

const RATE_FIELDS: { id: RateField; label: string }[] = [
  { id: "bookingRate", label: "Lead-to-booking conversion" },
  { id: "margin", label: "Job contribution margin" },
];

const INTERESTS = ["Google pay-per-lead ads (LSA)", "Moving company website", "Both"] as const;

const EMPTY_CONTACT = {
  name: "",
  company: "",
  phone: "",
  email: "",
  serviceArea: "",
  website: "",
  interest: INTERESTS[0] as string,
};
type Contact = typeof EMPTY_CONTACT;

// Money inputs stay as text while typing so a field can be cleared; blanks count as 0.
type MoneyDraft = Record<MoneyField, string>;
const toDraft = (input: RoiInputs): MoneyDraft => ({
  adBudget: String(input.adBudget),
  costPerLead: String(input.costPerLead),
  jobValue: String(input.jobValue),
  managementFee: String(input.managementFee),
});
const toAmount = (raw: string) => {
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : 0;
};

type Status = "idle" | "sending" | "sent" | "error";

export default function RoiCalculator({ id = "roi-calculator" }: { id?: string }) {
  const [money, setMoney] = useState<MoneyDraft>(() => toDraft(ROI_DEFAULTS));
  const [rates, setRates] = useState<Record<RateField, number>>({
    bookingRate: ROI_DEFAULTS.bookingRate,
    margin: ROI_DEFAULTS.margin,
  });
  const [contact, setContact] = useState<Contact>(EMPTY_CONTACT);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const inputs: RoiInputs = useMemo(
    () => ({
      adBudget: toAmount(money.adBudget),
      costPerLead: toAmount(money.costPerLead),
      jobValue: toAmount(money.jobValue),
      managementFee: toAmount(money.managementFee),
      ...rates,
    }),
    [money, rates],
  );
  const result = useMemo(() => calculateRoi(inputs), [inputs]);
  const isPositive = result.contributionAfterMarketing >= 0;

  const update = (field: keyof Contact, value: string) => setContact((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendToInbox(
        `New ${BUSINESS.name} growth audit request — ${contact.company}`,
        {
          "Full name": contact.name,
          "Company name": contact.company,
          Phone: contact.phone,
          Email: contact.email,
          "Service area": contact.serviceArea,
          Website: contact.website || "—",
          "Interested in": contact.interest,
          "Monthly ad budget": formatUsd(inputs.adBudget),
          "Estimated cost per lead": formatUsd(inputs.costPerLead),
          "Average job value": formatUsd(inputs.jobValue),
          "Monthly management fee": formatUsd(inputs.managementFee),
          "Lead-to-booking conversion": formatPercent(inputs.bookingRate),
          "Job contribution margin": formatPercent(inputs.margin),
          "Estimated leads": Math.round(result.leads),
          "Estimated booked moves": result.bookedMoves.toFixed(1),
          "Potential revenue": formatUsd(result.revenue),
          "Contribution after marketing": formatUsd(result.contributionAfterMarketing),
          "Cost per booked move": result.costPerBookedMove === null ? "—" : formatUsd(result.costPerBookedMove),
        },
        honeypot,
      );
      setStatus("sent");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section className="ms-section roi" id={id} aria-label="Moving company ROI calculator">
      <div className="ms-section__inner">
        <SectionHead
          eyebrow="Free growth audit"
          title="Run your numbers."
          sub="The Moving Company ROI Calculator. Put in your own numbers, see what Google pay-per-lead advertising could mean for your business, then send them to us for a free audit."
        />

        <div className="roi__panel">
          {/* ---- step 1: the calculator ---- */}
          <div className="roi__inputs">
            <p className="roi__step">
              <span>1</span> Your numbers
            </p>

            <div className="roi__money">
              {MONEY_FIELDS.map((field) => (
                <label key={field.id} className="roi__field">
                  <span className="roi__label">{field.label}</span>
                  <span className="roi__money-input">
                    <span aria-hidden="true">$</span>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step={field.step}
                      value={money[field.id]}
                      onChange={(e) => setMoney((prev) => ({ ...prev, [field.id]: e.target.value }))}
                    />
                  </span>
                </label>
              ))}
            </div>

            {RATE_FIELDS.map((field) => {
              const limits = ROI_LIMITS[field.id];
              const fill = ((rates[field.id] - limits.min) / (limits.max - limits.min)) * 100;
              return (
                <label key={field.id} className="roi__field roi__field--range">
                  <span className="roi__label">
                    {field.label}
                    <strong>{formatPercent(rates[field.id])}</strong>
                  </span>
                  <input
                    type="range"
                    min={limits.min}
                    max={limits.max}
                    step={limits.step}
                    value={rates[field.id]}
                    style={{ ["--fill" as string]: `${fill}%` }}
                    onChange={(e) => setRates((prev) => ({ ...prev, [field.id]: Number(e.target.value) }))}
                  />
                </label>
              );
            })}
          </div>

          <div className="roi__results" aria-live="polite">
            <p className="roi__results-title">
              <MoveIcon name="truck" className="roi__results-icon" />
              Your estimate
            </p>
            <dl className="roi__stats">
              <div>
                <dt>Estimated leads</dt>
                <dd>{Math.round(result.leads)}</dd>
              </div>
              <div>
                <dt>Estimated booked moves</dt>
                <dd>{result.bookedMoves.toFixed(1)}</dd>
              </div>
              <div>
                <dt>Potential revenue</dt>
                <dd>{formatUsd(result.revenue)}</dd>
              </div>
              <div>
                <dt>Cost per booked move</dt>
                <dd>{result.costPerBookedMove === null ? "—" : formatUsd(result.costPerBookedMove)}</dd>
              </div>
              <div className={`roi__stat-main${isPositive ? "" : " is-negative"}`}>
                <dt>Contribution after marketing</dt>
                <dd>{formatUsd(result.contributionAfterMarketing)}</dd>
              </div>
            </dl>
            <p className="roi__disclaimer">{ROI_DISCLAIMER}</p>
          </div>
        </div>

        {/* ---- step 2: the audit / quote request ---- */}
        <div className="roi__request">
          {status === "sent" ? (
            <div className="roi__success" role="status">
              <MoveIcon name="calendar" className="roi__success-icon" />
              <h3>Request received.</h3>
              <p>
                We have your numbers. Our team will review {contact.company || "your company"}&apos;s Google
                visibility and call you to walk through your free growth audit.
              </p>
              <button
                type="button"
                className="roi__reset"
                onClick={() => {
                  setContact(EMPTY_CONTACT);
                  setStatus("idle");
                }}
              >
                Send another request
              </button>
            </div>
          ) : (
            <form className="roi__form" onSubmit={handleSubmit}>
              <p className="roi__step">
                <span>2</span> Get your free growth audit
              </p>

              <div className="roi__form-grid">
                <label className="roi__field">
                  <span className="roi__label">Full name</span>
                  <input required autoComplete="name" value={contact.name} onChange={(e) => update("name", e.target.value)} />
                </label>
                <label className="roi__field">
                  <span className="roi__label">Moving company name</span>
                  <input required autoComplete="organization" value={contact.company} onChange={(e) => update("company", e.target.value)} />
                </label>
                <label className="roi__field">
                  <span className="roi__label">Phone</span>
                  <input required type="tel" autoComplete="tel" value={contact.phone} onChange={(e) => update("phone", e.target.value)} />
                </label>
                <label className="roi__field">
                  <span className="roi__label">Email</span>
                  <input required type="email" autoComplete="email" value={contact.email} onChange={(e) => update("email", e.target.value)} />
                </label>
                <label className="roi__field">
                  <span className="roi__label">City &amp; state you serve</span>
                  <input required placeholder="e.g. Dallas, TX" value={contact.serviceArea} onChange={(e) => update("serviceArea", e.target.value)} />
                </label>
                <label className="roi__field">
                  <span className="roi__label">Website (optional)</span>
                  <input type="url" inputMode="url" placeholder="https://" autoComplete="url" value={contact.website} onChange={(e) => update("website", e.target.value)} />
                </label>
                <label className="roi__field roi__field--wide">
                  <span className="roi__label">Interested in</span>
                  <select value={contact.interest} onChange={(e) => update("interest", e.target.value)}>
                    {INTERESTS.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
              </div>

              {/* spam trap: hidden from people, filled in by bots; FormSubmit drops those */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="roi__honey"
              />

              {status === "error" && (
                <p className="roi__error" role="alert">
                  Sorry, your request didn&apos;t go through. Please try again, or call us at{" "}
                  <a href={telHref}>{BUSINESS.phone.display}</a>.
                </p>
              )}

              <div className="roi__submit-row">
                <button type="submit" className="roi__submit" disabled={status === "sending"} aria-busy={status === "sending"}>
                  {status === "sending" ? "Sending..." : "Get My Free Growth Audit"}
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <p className="roi__privacy">
                  Your numbers are sent with your request so we can prepare your audit.
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
