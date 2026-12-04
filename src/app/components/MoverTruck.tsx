"use client";

import { useId } from "react";

/**
 * Animated moving truck drawn in the Upscalers logo style (heavy black
 * outline, white fill, halftone-dot shading). It stands in for the template's
 * chrome arrow (hero, CTA, menu), so it is drawn black-on-white and reuses the
 * same blend/invert CSS that the arrow image used on light and dark panels.
 *
 * Motion (wheels, bounce, road, speed lines, exhaust) lives in main.css under
 * "MOVER TRUCK" and is disabled for prefers-reduced-motion.
 */
export default function MoverTruck({ className = "" }: { className?: string }) {
  // Pattern ids must be unique per instance (hero, CTA and menu render at once);
  // React ids contain characters that are awkward inside url(#…), so strip them.
  const dotsId = `mt-dots-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const dots = `url(#${dotsId})`;

  return (
    <svg
      className={`mover-truck ${className}`.trim()}
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="Moving truck"
    >
      <defs>
        <pattern id={dotsId} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="8" r="3.4" fill="#3a3a3a" />
        </pattern>
      </defs>

      {/* road + halftone ground shadow */}
      <ellipse cx="390" cy="384" rx="290" ry="18" fill={dots} />
      <path className="mover-truck__road" d="M30 404H700" stroke="#0c0c0d" strokeWidth="8" strokeLinecap="round" />

      {/* speed lines trailing behind */}
      <g stroke="#0c0c0d" strokeWidth="14" strokeLinecap="round">
        <path className="mover-truck__speed" d="M24 150H92" />
        <path className="mover-truck__speed" d="M8 204H82" />
        <path className="mover-truck__speed" d="M34 258H90" />
      </g>

      {/* exhaust puffs */}
      <g fill="#fff" stroke="#0c0c0d" strokeWidth="8">
        <circle className="mover-truck__puff" cx="86" cy="318" r="12" />
        <circle className="mover-truck__puff" cx="60" cy="304" r="16" />
        <circle className="mover-truck__puff" cx="30" cy="284" r="19" />
      </g>

      <g className="mover-truck__body" strokeLinejoin="round" strokeLinecap="round">
        {/* cargo box */}
        <rect x="112" y="72" width="368" height="246" rx="22" fill="#fff" />
        <path d="M118 256H474V296Q474 314 456 314H136Q118 314 118 296Z" fill={dots} />
        <path d="M114 256H478" stroke="#0c0c0d" strokeWidth="12" />
        <rect x="112" y="72" width="368" height="246" rx="22" stroke="#0c0c0d" strokeWidth="18" />

        {/* growth arrow on the box — the Upscalers mark, "scale" in Moverscale */}
        <path
          d="M176 214L244 160L286 192L378 120"
          stroke="#0c0c0d"
          strokeWidth="22"
        />
        <path d="M336 112L398 104L392 166Z" fill="#0c0c0d" stroke="#0c0c0d" strokeWidth="10" />

        {/* cab */}
        <path
          d="M480 146H590Q608 146 619 160L667 226Q676 238 676 254V318H480Z"
          fill="#fff"
        />
        <path d="M486 270H670V306Q670 312 664 312H486Z" fill={dots} />
        <path d="M480 270H674" stroke="#0c0c0d" strokeWidth="12" />
        <path
          d="M480 146H590Q608 146 619 160L667 226Q676 238 676 254V318H480Z"
          stroke="#0c0c0d"
          strokeWidth="18"
        />
        <path d="M504 172H584Q592 172 597 179L634 232H504Z" fill="#0c0c0d" />
        <path d="M524 216L546 184" stroke="#fff" strokeWidth="9" />
        <rect x="508" y="248" width="30" height="9" rx="4.5" fill="#0c0c0d" />
        <rect x="652" y="262" width="26" height="16" rx="5" fill="#fff" stroke="#0c0c0d" strokeWidth="7" />

        {/* chassis + bumper */}
        <rect x="100" y="310" width="592" height="22" rx="11" fill="#0c0c0d" />

        {/* wheel arches */}
        <path d="M148 322A58 58 0 0 1 264 322" fill="#fff" stroke="#0c0c0d" strokeWidth="16" />
        <path d="M528 322A58 58 0 0 1 644 322" fill="#fff" stroke="#0c0c0d" strokeWidth="16" />
      </g>

      {[206, 586].map((cx) => (
        <g key={cx} className="mover-truck__wheel">
          <circle cx={cx} cy="340" r="48" fill="#0c0c0d" />
          <circle cx={cx} cy="340" r="38" stroke="#fff" strokeWidth="5" strokeDasharray="12 18" />
          <circle cx={cx} cy="340" r="20" fill="#fff" />
          <circle cx={cx} cy="340" r="7" fill="#0c0c0d" />
          <circle cx={cx} cy="327" r="3.5" fill="#0c0c0d" />
          <circle cx={cx} cy="353" r="3.5" fill="#0c0c0d" />
          <circle cx={cx - 13} cy="340" r="3.5" fill="#0c0c0d" />
          <circle cx={cx + 13} cy="340" r="3.5" fill="#0c0c0d" />
        </g>
      ))}
    </svg>
  );
}
