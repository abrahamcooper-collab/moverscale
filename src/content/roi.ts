/**
 * Moving Company ROI Calculator — the quotation form from the owner's
 * website plan (ChatGPT chat, recorded in business-info.md).
 *
 * The defaults reproduce the plan's worked example exactly:
 * $1,500 budget / $40 per lead → 37.5 leads → 9.4 booked moves at 25%
 * → $7,500 revenue at $800 a move → $1,150 after marketing at a 40% margin
 * and a $350 management fee.
 */

export type RoiInputs = {
  /** Monthly ad budget, paid to Google ($). */
  adBudget: number;
  /** Estimated cost per lead ($). */
  costPerLead: number;
  /** Average revenue from one booked move ($). */
  jobValue: number;
  /** Monthly management fee ($). */
  managementFee: number;
  /** Share of leads that book a move, 0–1. */
  bookingRate: number;
  /** Contribution margin on a move, 0–1. */
  margin: number;
};

export type RoiResult = {
  leads: number;
  bookedMoves: number;
  revenue: number;
  /** Margin on the booked moves minus ad spend and management fee. */
  contributionAfterMarketing: number;
  /** (ad budget + management fee) ÷ booked moves; null when nothing books. */
  costPerBookedMove: number | null;
};

export const ROI_DEFAULTS: RoiInputs = {
  adBudget: 1500,
  costPerLead: 40,
  jobValue: 800,
  managementFee: 350,
  bookingRate: 0.25,
  margin: 0.4,
};

export const ROI_LIMITS = {
  bookingRate: { min: 0.05, max: 0.6, step: 0.01 },
  margin: { min: 0.1, max: 0.7, step: 0.01 },
} as const;

export const ROI_DISCLAIMER =
  "Illustrative estimates only. Actual results vary. Excludes fixed overhead and one-time setup fees.";

export function calculateRoi(input: RoiInputs): RoiResult {
  const leads = input.costPerLead > 0 ? input.adBudget / input.costPerLead : 0;
  const bookedMoves = leads * input.bookingRate;
  const revenue = bookedMoves * input.jobValue;
  const marketingCost = input.adBudget + input.managementFee;
  return {
    leads,
    bookedMoves,
    revenue,
    contributionAfterMarketing: revenue * input.margin - marketingCost,
    costPerBookedMove: bookedMoves > 0 ? marketingCost / bookedMoves : null,
  };
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

export const formatUsd = (value: number) => usd.format(Math.round(value));
export const formatPercent = (share: number) => `${Math.round(share * 100)}%`;
