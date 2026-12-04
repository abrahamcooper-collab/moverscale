"use client";

import React, { useState } from "react";
import Link from "next/link";
import ScrollRevealText from "../components/ScrollRevealText";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { BUSINESS, formatAddress } from "@/content/business";
import { SERVICES } from "@/content/services";
import { sendToInbox } from "@/lib/formsubmit";

// Cards copy their value on click (template behaviour), so they carry no links.
const CONTACT_INFO = [
  { title: "Email Us", val: BUSINESS.email, icon: "✉" },
  { title: "Call Us", val: `+1 ${BUSINESS.phone.display}`, icon: "☎" },
  ...BUSINESS.offices.map((office) => ({ title: office.label, val: formatAddress(office), icon: "⚲" })),
  { title: "Business Hours", val: BUSINESS.hours.display, icon: "🕒" },
];

const SERVICE_OPTIONS = [...SERVICES.map((service) => service.name), "Both (LSA + Website)"];
const EMPTY_FORM = { name: "", email: "", phone: "", service: SERVICE_OPTIONS[0], message: "" };

type SubmitStatus = "idle" | "sending" | "error";

export default function ContactClient() {
  const { containerRef, isVisible } = useScrollReveal();
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await sendToInbox(`New ${BUSINESS.name} strategy call request — ${formData.name}`, formData, honeypot);
      setStatus("idle");
      setSubmitted(true);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  return (
    <>
      {/* Premium Hero */}
      <section className="contact-hero">
        <div className="contact-hero__glow" />
        <div className="contact-hero__inner">
          <nav className="contact-hero__breadcrumbs">
            <Link href="/">Home</Link>
            <span className="contact-hero__breadcrumbs-sep">/</span>
            <span>Book a Strategy Call</span>
          </nav>
          <h1 className="contact-hero__title">
            <ScrollRevealText text="Book a strategy call." />
          </h1>
          <p className="contact-hero__subtitle">
            Tell us about your moving company and we&apos;ll call you to talk through Google pay-per-lead advertising, your website, and what it would take to keep your trucks busy.
          </p>
        </div>
      </section>

      <section className="contact-page" ref={containerRef}>
        <div className="contact-page__grid">
          {/* Interactive Form Side */}
          <div 
            data-index="0"
            className={`contact-page__form-container reveal-up ${isVisible(0) ? "is-visible" : ""}`.trim()}
          >
            {submitted ? (
              <div className="contact-page__success">
                <div className="contact-page__success-checkmark">
                  <span>✓</span>
                </div>
                <h2>Request Received</h2>
                <p>We have your request. Our team will review your moving company&apos;s Google presence and call you to book your strategy call.</p>
                <button 
                  type="button" 
                  onClick={() => {
                    setSubmitted(false);
                    setFormData(EMPTY_FORM);
                  }}
                  className="contact-page__reset-btn"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <div className={`contact-form__field ${focusedField === "name" || formData.name ? "is-active" : ""}`}>
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className={`contact-form__field ${focusedField === "email" || formData.email ? "is-active" : ""}`}>
                    <label htmlFor="email">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className={`contact-form__field ${focusedField === "phone" || formData.phone ? "is-active" : ""}`}>
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="(555) 0199"
                      value={formData.phone}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField(null)}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className={`contact-form__field is-active`}>
                    <label htmlFor="service">Desired Service</label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={`contact-form__field ${focusedField === "message" || formData.message ? "is-active" : ""}`}>
                  <label htmlFor="message">Your Project Details</label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    placeholder="Tell us about your moving company, the areas you serve, and your goals..."
                    value={formData.message}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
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
                  style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
                />

                {status === "error" && (
                  <p className="contact-form__error" role="alert">
                    Sorry, your request didn&apos;t go through. Please try again, or call us at{" "}
                    <a href={`tel:${BUSINESS.phone.e164}`}>{BUSINESS.phone.display}</a>.
                  </p>
                )}

                <button type="submit" className="contact-form__submit" disabled={status === "sending"} aria-busy={status === "sending"}>
                  <span>{status === "sending" ? "Sending..." : "Request My Strategy Call"}</span>
                  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </form>
            )}
          </div>

          {/* Satisfying Info & Live Preview Side */}
          <div 
            data-index="1"
            className={`contact-page__info-container reveal-up ${isVisible(1) ? "is-visible" : ""}`.trim()}
            style={{ animationDelay: "0.2s" }}
          >
            {/* Live Interactive Preview Card */}
            <div className="contact-preview">
              <div className="contact-preview__header">
                <span className="contact-preview__dot" />
                <span className="contact-preview__dot" />
                <span className="contact-preview__dot" />
                <span className="contact-preview__title">LIVE AUDIT PROPOSAL</span>
              </div>
              <div className="contact-preview__body">
                <div className="contact-preview__meta">
                  <span className="contact-preview__tag">Lead Intel</span>
                  <span className="contact-preview__date">Now</span>
                </div>
                <div className="contact-preview__content">
                  <p className="contact-preview__line">
                    <span className="lbl">Client:</span>{" "}
                    <span className="val">{formData.name || "Undetermined Client"}</span>
                  </p>
                  <p className="contact-preview__line">
                    <span className="lbl">Channel:</span>{" "}
                    <span className="val">{formData.email || "No email entered"}</span>
                  </p>
                  <p className="contact-preview__line">
                    <span className="lbl">Objective:</span>{" "}
                    <span className="val text-accent">{formData.service}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Premium Info Cards */}
            <div className="contact-page__info-grid">
              {CONTACT_INFO.map((info) => (
                <div 
                  key={info.title} 
                  className="contact-page__info-card"
                  onClick={() => handleCopy(info.val)}
                >
                  <span className="contact-page__info-icon">{info.icon}</span>
                  <div className="contact-page__info-content">
                    <h3>{info.title}</h3>
                    <span className="contact-page__info-val contact-page__info-val--link">
                      {info.val}
                      <span className="contact-page__copy-tooltip">
                        {copiedText === info.val ? "Copied!" : "Click to Copy"}
                      </span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
