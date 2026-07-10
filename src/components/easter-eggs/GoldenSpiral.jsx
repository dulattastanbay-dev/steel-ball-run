import { useMemo } from "react";

const PHI = (1 + Math.sqrt(5)) / 2;

/** Golden-ratio spiral traced over the viewport while the warp runs. */
export default function GoldenSpiral({ active }) {
  const points = useMemo(() => {
    const b = Math.log(PHI) / (Math.PI / 2);
    const pts = [];
    for (let t = 0; t <= Math.PI * 5.75; t += 0.06) {
      const r = 2.2 * Math.exp(b * t);
      pts.push(
        `${(500 + r * Math.cos(t)).toFixed(1)},${(309 - r * Math.sin(t)).toFixed(1)}`,
      );
    }
    return pts.join(" ");
  }, []);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="spiral-overlay pointer-events-none fixed inset-0 z-[85]"
    >
      <svg
        viewBox="0 0 1000 618"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <polyline
          points={points}
          pathLength="1"
          fill="none"
          stroke="var(--color-gold-bright)"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="spiral-path"
        />
      </svg>
    </div>
  );
}
