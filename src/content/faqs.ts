/**
 * Homepage / audit-page FAQs about Google Local Services Ads (LSA), the main
 * service. Answers use only what the owner's website plan (ChatGPT chat) and
 * business-info.md state: pay-per-lead, ads at the top of Google, direct
 * calls, the nine LSA management items, separate ad spend, client-owned
 * accounts and booked-move reporting. Drafted for the owner's review.
 */

export type Faq = { question: string; answer: string };

export const FAQS: Faq[] = [
  {
    question: "What are Google Local Services Ads?",
    answer:
      "Local Services Ads (LSA) are Google's pay-per-lead ads. They appear at the very top of Google when someone searches for movers in your area, and customers can call or message your moving company straight from the ad.",
  },
  {
    question: "How is LSA different from regular Google Ads?",
    answer:
      "Regular search ads charge you for clicks, whether or not the visitor ever contacts you. With Local Services Ads you pay for eligible customer enquiries, the calls and messages from people looking for a mover, instead of paying for clicks to your website.",
  },
  {
    question: "Is my moving company eligible for Local Services Ads?",
    answer:
      "Availability depends on Google's categories and your location, so we start with an eligibility assessment. If you qualify, we set up your LSA account and guide you through Google's business verification so you can go live.",
  },
  {
    question: "What does your LSA management include?",
    answer:
      "Account setup and configuration, business verification assistance, service area optimization, service and job type configuration, budget and bidding management, lead monitoring and dispute assistance, campaign optimization, ongoing account management and performance reporting.",
  },
  {
    question: "How much do Local Services Ads cost?",
    answer:
      "There are two separate costs. Your ad budget goes directly to Google, and you choose how much to spend. Our one-time setup fee and monthly management fee are separate and listed in our packages. Use the ROI calculator to see what a budget could mean in booked moves.",
  },
  {
    question: "What happens with bad or invalid leads?",
    answer:
      "We monitor every lead that comes in and help you dispute the ones that don't qualify. We also review your service areas, job types and targeting, and how calls are handled once they arrive, so more of your leads turn into booked moves.",
  },
  {
    question: "How do you measure results?",
    answer:
      "By booked moves, not just leads. Your monthly report covers ad spend, cost per lead, answered calls, booked jobs and your cost per booked move, wherever you share your booking data with us.",
  },
  {
    question: "Do I need a website to run Local Services Ads?",
    answer:
      "No. Customers contact you directly from the ad, so LSA can start on its own. If your current website is losing you customers, we'll tell you and can build one made for movers.",
  },
  {
    question: "Who owns the LSA account?",
    answer:
      "You do. Your business keeps ownership of its Google accounts and pays Google directly. We manage the campaign for you.",
  },
  {
    question: "Can you guarantee results?",
    answer:
      "No honest agency can promise a number of moves. Results depend on your market, budget, reviews and how quickly you answer the phone. What we commit to is proper setup, ongoing optimization and monthly reporting you can measure us by.",
  },
  {
    question: "Are you Google?",
    answer:
      "No. We are an independent marketing agency, powered by Upscalers, and we are not affiliated with Google.",
  },
];
