/**
 * Torn-paper section divider. `fill` should be the background color of the
 * section the tear "belongs" to; `flip` points the tear upward.
 */
export default function TornDivider({ fill = "var(--color-parchment)", flip = false, className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1440 70"
        preserveAspectRatio="none"
        className="block h-[42px] w-full md:h-[64px]"
        style={flip ? { transform: "rotate(180deg)" } : undefined}
      >
        <path
          d="M0,70 L0,38 L47,44 L90,26 L150,40 L210,18 L260,40 L320,30 L380,48 L430,22 L490,36 L545,14 L600,42 L660,28 L720,46 L775,20 L830,38 L890,26 L950,44 L1010,16 L1070,36 L1125,24 L1180,44 L1240,30 L1300,18 L1355,42 L1400,26 L1440,38 L1440,70 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
