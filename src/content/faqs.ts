/**
 * Homepage / audit-page FAQs. The questions are the objections listed in the
 * owner's website plan (ChatGPT chat, "Objection handling system"); the answers
 * follow the direction the plan gives for each and use only facts recorded in
 * business-info.md. Drafted for the owner's review.
 */

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "Do you only work with moving companies?",
    answer:
      "Yes. Unlike general agencies offering dozens of unrelated services, we focus on the moving industry: Google pay-per-lead advertising and websites for movers, nationwide.",
  },
  {
    question: "I already run Google Ads. Why would I need you?",
    answer:
      "Plenty of movers do. The question is what each booked move is costing you. In your free audit we look at your campaign type, your results and where the management gaps are, then tell you plainly whether we can improve them.",
  },
  {
    question: "Leads are too expensive. Is this worth it?",
    answer:
      "Cost per lead only tells half the story. What matters is your cost per booked move. Use the calculator above with your own numbers: budget, cost per lead, booking rate and average job value.",
  },
  {
    question: "What if I get bad leads?",
    answer:
      "We monitor every lead, help you dispute the ones that don't qualify, and review targeting and lead quality with you, including how calls are handled once they come in.",
  },
  {
    question: "Can you guarantee results?",
    answer:
      "No honest agency can promise a number of moves. Results depend on your market, budget, reviews and how quickly you answer the phone. What we commit to is proper setup, ongoing optimization and monthly reporting you can measure us by.",
  },
  {
    question: "Do I need a new website first?",
    answer:
      "Not necessarily. Google's pay-per-lead ads let customers call you directly, so advertising can start on its own. If your current website is losing you customers, we'll tell you and can build one made for movers.",
  },
  {
    question: "Who pays Google, and who owns the account?",
    answer:
      "You do. Your advertising budget is separate from our fees and goes straight to Google, and your business keeps ownership of its Google accounts.",
  },
  {
    question: "Are you Google?",
    answer:
      "No. We are an independent marketing agency, powered by Upscalers, and we are not affiliated with Google.",
  },
];
