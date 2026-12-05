# Moverscale — Business Info

## Template
- Template site: local project `/Upscalers/upscalers` (Next.js 16 + React 19 + Tailwind 4 + Lenis), copied
  as-is into this folder on 2026-12-03, including its uncommitted edits to `VideoTestimonial.tsx` and `main.css`.
- Template pages to replicate: Home, Services hub, service detail pages, About, Contact, Privacy, Terms.
- Colors: **the website plan's artifact theme** (owner, 2026-12-05, replacing "same as template"):
  navy #111820 (default, dark), lime #c7f45b accent with navy text, light text #ededed,
  money green #04b84c. Light toggle: cool off-white #f4f6f8, ink #111820, accent text #4d7c0f.

## Business
- Display name: **Moverscale** (one word everywhere; the owner's notes also wrote "Mover Scale". Owner chose one word.)
- What it is: a growth agency for **moving companies** only. It runs Google Local Services Ads (LSA)
  and builds moving-company websites.
- Relationship: powered by Upscalers (upscalers.us); uses the Business Upscalers LLC support email
  and the same two office addresses.
- Schema.org type: `ProfessionalService` (a marketing agency, not a mover, so not `MovingCompany`)

## Contact
- Phone (display): (929) 224-2482            Phone (E.164): +19292242482
- Email: support@businessupscalersllc.com
- New Jersey Office: 32 Morningside Ave, South River, NJ 08882, USA
- New York Office: 2442 Brigham Street Fl 2, Brooklyn, NY 11235, USA
- Hours: Mon - Fri, 9:00 AM - 6:00 PM EST (owner: keep the template's hours)
- Google Business Profile (GMB) URL: https://share.google/bYW6f3TWp3gqtKD0L (owner: use Upscalers' GBP)
- Social links: none of Moverscale's own. The footer "Ecosystem" keeps Upscalers' links (Instagram, LinkedIn, Facebook, YouTube).

## Services

### 1. Movers Google Local Services Ads Management  (slug: `google-local-services-ads`)
What's included (owner's list, verbatim):
- LSA Account Setup & Configuration
- Business Verification Assistance
- Service Area Optimization
- Service & Job Type Configuration
- Budget & Bidding Management
- Lead Monitoring & Dispute Assistance
- Campaign Performance Optimization
- Ongoing Account Management
- Performance Reporting

> In the raw notes, "2. Moving Company Website Design" was written in the middle of this list. The
> bracket that opens before "LSA Account Setup" only closes after "Performance Reporting", and
> budget/bidding and lead disputes are LSA features. So all nine items are treated as LSA
> Management. Website Design was given no sub-items.

### 2. Moving Company Website Design  (slug: `moving-company-website-design`)
- What's included: _no list provided_
- Proof available: Prince Asong Moving website, Great Movers LLC website (greatmoverllc.com, which
  includes the instant quote form shown as a video in the template)

## Content sections (from owner, in order)
3. **How These Two Services Work Together** (heading only; no body copy provided)
4. **Why Choose Mover Scale?**
   - "We Understand the Moving Business."
   - "Unlike general agencies offering dozens of unrelated services, we focus on the moving industry."
5. **Results & Client Experience**
   - Prince Asong Moving: results (website)
   - Great Movers: results (website) + video testimonial
   - "Don't Just Take Our Word for It."
   - "Hear directly from a moving company owner about their experience working with Mover Scale."
   - Layout: client testimonial video first, then actual campaign screenshots and verified
     performance results.

## Service areas
| Area | Slug | Notes |
|---|---|---|
| None. Owner: no city pages; Moverscale serves movers nationwide. | | |

## Selling points
- Moving-industry focus only (no unrelated services).
- Testimonials: Prince Asong (owner, Prince Asong Moving). The video is already in `public/prince.mp4`.
  Great Movers video testimonial: _file not provided yet_.
- Stats: owner chose to **keep the template's figures** (400+, 24/7, 2, 10x+, 94%, 1.2M+) as they are.

## Brand assets
- Logo file(s): none. Owner chose an **animated SVG truck** drawn in the Upscalers logo's style (black outline and
  halftone dots). It replaces the chrome arrow in the hero, CTA block and menu, and is used as the logo icon and favicon.
- Existing assets that can be reused: `public/prince.mp4` (Prince Asong testimonial), Great Movers
  quote-form video (`ik.imagekit.io/j6u2tyqiv/upscalers/quoteform.mp4`), Prince Asong photos in
  `../prince-asong/public/images/princeasongwebsiteimages/`.
- Needed: Great Movers testimonial video, LSA campaign screenshots, verified performance results,
  Prince Asong Moving website URL.

## Owner instructions (binding)
- "Template to use : /Upscalers/upscalers" — same template, design and animations; different company data.
- "Trucks and Animations related to movers"
- "Powered by Upscalers.us on bottom right of website"
- Great Movers result: "(Video Testimonial bhi lagana)" — also add the Great Movers video testimonial.
- "Include your existing client's testimonial video here, followed by actual campaign screenshots
  and verified performance results."

## Decisions (Gate 1, 2026-12-03)
- Media: keep everything that's in the template (screenshots, videos, case studies). Ask for the rest later.
- Contact form: send through **FormSubmit** to support@businessupscalersllc.com.

## Website plan (owner, 2026-12-04)
Source: the owner's ChatGPT planning chat (shared link given in session on 2026-12-04). Owner: "follow that"
website structure; "the quotation form is very important".
- Homepage order: hero → client names ("Real businesses. Real results.") → results → video testimonials →
  problems we solve → services → website previews → how it works (Audit / Launch / Scale) → ROI calculator →
  FAQs → book a call.
- Hero copy: "More Calls. More Moves. More Revenue." / "Marketing exclusively for moving companies." /
  "Helping moving companies generate direct enquiries through Google advertising and high-converting websites."
  CTA "Get Your Free Growth Audit". Pre-footer CTA: "Ready to book more moves?" / "Schedule Your Free Audit".
- Pages added: Free Growth Audit (`/free-audit`), Case Studies (`/case-studies`), Website Portfolio (`/portfolio`).
  `/contact` is now "Book a Strategy Call".
- Quotation form = the chat's **Moving Company ROI Calculator** (owner: "the one form that is in the gpt chat").
  Inputs: monthly ad budget, cost per lead, average job value, monthly management fee, lead-to-booking
  conversion, job contribution margin. Outputs: leads, booked moves, revenue, contribution after marketing
  (+ cost per booked move). Defaults reproduce the chat's example ($1,500 / $40 / $800 / $350 / 25% / 40%).
  Followed by a free-audit request (name, company, phone, email, service area, website, interest) sent with
  the numbers through FormSubmit.
- Pricing (owner: "whatever gpt chat shows"): Campaign Launch $299–$599 one-time; Campaign Management
  $299–$599/mo; Website Development $799–$1,999 one-time. Google ad spend separate; client pays Google directly
  and owns its Google accounts.
- Disclosure (chat, "Compliance"): independent marketing agency, not affiliated with Google (footer + FAQ).
- Design: same Upscalers template; add only small, minimal moving-related elements (thin-line icons).
- Not built (chat's internal sales tools, not public site pages): personalized proposal pages,
  visibility snapshot, video proposals, internal sales portal, onboarding form.
- Client work shown (owner, 2026-12-05): **only Prince Asong Moving and Great Movers LLC** in every
  website and stats image (hero cards, services cards, homepage website previews, portfolio, case
  studies). Other clients' website and ranking/calls screenshots were removed.
  - Prince Asong Moving website: https://www.princeasongmovingllc.com/ (the Upscalers build; screenshot
    `public/websites/prince-asong-moving.jpg`). Stats: `public/images/services/LA2.png` (Google profile,
    4.6★ / 113 reviews) and its crop `prince-asong-reviews.png`.
  - Great Movers LLC website: https://greatmoverllc.com/ (`public/websites/great-movers.jpg`) and its
    instant quote form (`public/websites/great-movers-quote-form.png`). Screenshots taken 2026-12-05.
  - Testimonial videos: Prince Asong, A & B Locksmith (Brent). The Folks Lock & Key video was removed
    (owner, 2026-12-05: "that video does not belong here").

## Open questions
- Media still needed: Great Movers testimonial video, LSA campaign screenshots and verified results
  for Prince Asong Moving or Great Movers.
- Production domain (needed for absolute URLs in schema/metadata). `moverscale.com` is an unconfirmed placeholder.
- Copyright holder line (template: "Business Upscalers LLC").
- Body copy for "How These Two Services Work Together" (will be drafted from the service lists for review).
- Client logo files for the "Real businesses. Real results." strip (names only for now).
- Mover case studies with verified numbers (leads, cost per lead, ad spend, booked moves) — the chat's
  86-lead example is hypothetical and is NOT on the site.
- FAQs are LSA-focused (owner, 2026-12-05: "give LSA related answers"), drafted from the chat and the
  service list — owner to review. The chat's claim that Google
  is moving LSA into Performance Max for movers is not stated on the site; confirm before marketing it.
