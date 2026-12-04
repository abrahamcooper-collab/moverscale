/**
 * Minimal thin-line moving icons, drawn to match the hero truck: one stroke
 * weight, round caps, no fills. They inherit the text colour.
 */
import type { ReactNode } from "react";

export type MoveIconName =
  | "truck"
  | "box"
  | "route"
  | "phone"
  | "tag"
  | "chart"
  | "search"
  | "rocket"
  | "calendar"
  | "dolly";

const PATHS: Record<MoveIconName, ReactNode> = {
  truck: (
    <>
      <rect x="2.5" y="6" width="11" height="9" rx="1.2" />
      <path d="M13.5 9h4l3 3.5V15h-7" />
      <circle cx="7" cy="17" r="1.8" />
      <circle cx="17" cy="17" r="1.8" />
    </>
  ),
  box: (
    <>
      <path d="M3.5 8 12 4l8.5 4v8L12 20l-8.5-4Z" />
      <path d="M3.5 8 12 12l8.5-4M12 12v8" />
    </>
  ),
  route: (
    <>
      <circle cx="6" cy="18" r="2" />
      <path d="M18 10.5c-2.2-2.4-3.3-4.1-3.3-5.2a3.3 3.3 0 0 1 6.6 0c0 1.1-1.1 2.8-3.3 5.2Z" />
      <path d="M8 18h5.5a3 3 0 0 0 0-6h-3a3 3 0 0 1 0-6H12" strokeDasharray="2 2.5" />
    </>
  ),
  phone: (
    <path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
  ),
  tag: (
    <>
      <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1 1 0 0 1 0 1.4l-7.1 7.1a1 1 0 0 1-1.4 0Z" />
      <circle cx="8" cy="8" r="1.4" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 20.5h17" />
      <path d="m5 16 4.5-4.5 3.5 3L19.5 8" />
      <path d="M15.5 8h4v4" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="m15 15 5.5 5.5" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 15.5 8.5 12c1.5-4.6 4.7-7.6 11-8.5-.9 6.3-3.9 9.5-8.5 11Z" />
      <path d="M9 12.5H5.5l2.5-3.2h3.2M11.5 15v3.5l3.2-2.5v-3.2" />
      <path d="M6.5 17.5 4 20" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="1.6" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="m9 14.5 2 2 4-4" />
    </>
  ),
  dolly: (
    <>
      <path d="M4 3.5h2.2l3.3 13" />
      <circle cx="11" cy="18.5" r="2" />
      <path d="M13 18h7.5" />
      <rect x="10.5" y="7" width="8" height="7.5" rx="1" transform="rotate(-14 14.5 10.75)" />
    </>
  ),
};

export default function MoveIcon({ name, className = "" }: { name: MoveIconName; className?: string }) {
  return (
    <svg
      className={`move-icon ${className}`.trim()}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name]}
    </svg>
  );
}
