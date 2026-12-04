/**
 * Animated moving truck, drawn as a minimal thin-line icon: open outlines,
 * no shading, generous empty space. It stands in for the template's chrome
 * arrow (hero, CTA, menu), so it is drawn black-on-white and reuses the same
 * blend/invert CSS that the arrow image used on light and dark panels.
 *
 * Colours come from CSS: lines use currentColor (--truck-ink) and the fills use
 * --truck-fill, so a host can match the fill to its background and the truck
 * reads as transparent. The fills still mask the lines behind them, which
 * leaves a clean gap around each wheel. Defaults: black ink, white fill.
 *
 * Motion (wheels, bounce, road, speed lines, exhaust) lives in main.css under
 * "MOVER TRUCK" and is disabled for prefers-reduced-motion.
 */
const INK = "currentColor";
const LINE = 5;

export default function MoverTruck({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`mover-truck ${className}`.trim()}
      viewBox="0 0 720 440"
      fill="none"
      role="img"
      aria-label="Moving truck"
    >
      {/* road */}
      <path
        className="mover-truck__road"
        d="M96 352H644"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* speed lines trailing behind */}
      <g stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path className="mover-truck__speed" d="M70 176H118" />
        <path className="mover-truck__speed" d="M54 216H112" />
        <path className="mover-truck__speed" d="M74 256H118" />
      </g>

      {/* exhaust puffs */}
      <g className="mover-truck__fill" stroke={INK} strokeWidth="4">
        <circle className="mover-truck__puff" cx="128" cy="292" r="7" />
        <circle className="mover-truck__puff" cx="106" cy="282" r="9" />
        <circle className="mover-truck__puff" cx="82" cy="268" r="11" />
      </g>

      <g
        className="mover-truck__body"
        stroke={INK}
        strokeWidth={LINE}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* cargo box */}
        <rect x="150" y="112" width="320" height="196" rx="16" className="mover-truck__fill" />

        {/* growth arrow — the "scale" in Moverscale, kept light */}
        <path d="M212 252L266 210L298 234L372 172" />
        <path d="M340 168H376V204" />

        {/* cab */}
        <path
          d="M470 170H544Q557 170 565 181L598 228Q606 239 606 252V292Q606 308 590 308H470Z"
          className="mover-truck__fill"
        />
        <path d="M496 192H536Q543 192 547 198L570 232H496Z" />
        <path d="M498 262H520" />
      </g>

      {/* wheels: white disc masks the body edge, ring has a gap so the spin reads */}
      {[232, 538].map((cx) => (
        <g key={cx} className="mover-truck__wheel">
          <circle cx={cx} cy="314" r="40" className="mover-truck__fill" />
          <circle
            cx={cx}
            cy="314"
            r="28"
            stroke={INK}
            strokeWidth={LINE}
            strokeLinecap="round"
            strokeDasharray="150 26"
          />
          <circle cx={cx} cy="314" r="5" fill={INK} />
        </g>
      ))}
    </svg>
  );
}
