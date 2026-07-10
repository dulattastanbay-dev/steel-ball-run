import { useMemo } from "react";

function crackPoints(cx, cy) {
  const segs = 9 + Math.floor(Math.random() * 4);
  const dir = Math.random() * Math.PI * 2;
  let x = cx;
  let y = cy;
  const pts = [`${x.toFixed(0)},${y.toFixed(0)}`];
  for (let i = 0; i < segs; i++) {
    const step = 30 + Math.random() * 55;
    const wobble = (Math.random() - 0.5) * 1.1;
    x += Math.cos(dir + wobble) * step;
    y += Math.sin(dir + wobble) * step;
    pts.push(`${x.toFixed(0)},${y.toFixed(0)}`);
  }
  return pts.join(" ");
}

function Fist({ flip, glow }) {
  return (
    <svg
      viewBox="0 0 140 90"
      className="h-auto w-full"
      style={{
        transform: flip ? "scaleX(-1)" : undefined,
        filter: `drop-shadow(0 0 10px ${glow})`,
      }}
      aria-hidden="true"
    >
      <g stroke="#f4e9cd" strokeWidth="3" strokeLinecap="round" opacity=".8">
        <line x1="2" y1="24" x2="46" y2="26" />
        <line x1="0" y1="45" x2="40" y2="45" />
        <line x1="4" y1="66" x2="48" y2="63" />
      </g>
      <path
        d="M10,34 L74,28 L76,62 L12,56 Z"
        fill="#efe0bd"
        stroke="#120c05"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M72,22 C96,18 116,26 120,38 C124,50 118,64 104,68 C90,72 76,70 70,64 C64,56 62,30 72,22 Z"
        fill="#f4e9cd"
        stroke="#120c05"
        strokeWidth="4.5"
      />
      <g fill="none" stroke="#120c05" strokeWidth="3" strokeLinecap="round">
        <path d="M116,34 C122,36 124,40 122,44" />
        <path d="M114,46 C120,48 121,52 119,55" />
        <path d="M110,56 C115,58 116,61 114,64" />
      </g>
      <path
        d="M78,58 C86,62 96,62 102,58"
        fill="none"
        stroke="#120c05"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ORA_WORDS = [
  { rot: -8, glow: "var(--color-stand-cyan)", delay: 0.05 },
  { rot: 4, glow: "var(--color-stand-magenta)", delay: 0.25 },
  { rot: -3, glow: "var(--color-stand-cyan)", delay: 0.45 },
];

/**
 * Easter egg #2 — typing O-R-A unleashes the barrage: screenshake (applied
 * upstream on #shake-root), viewport fissures, and motion-blurred fists.
 */
export default function OraBarrage({ active, epoch, reduced }) {
  const scene = useMemo(() => {
    if (!active) return null;
    return {
      fists: Array.from({ length: 14 }, (_, i) => ({
        left: 12 + Math.random() * 68,
        top: 14 + Math.random() * 62,
        delay: i * 0.075,
        rot: (Math.random() - 0.5) * 70,
        dx: (Math.random() - 0.5) * 320,
        dy: (Math.random() - 0.5) * 220,
        s: 0.7 + Math.random(),
        glow:
          Math.random() > 0.5
            ? "var(--color-stand-cyan)"
            : "var(--color-stand-magenta)",
        flip: Math.random() > 0.5,
      })),
      cracks: Array.from({ length: 6 }, () =>
        crackPoints(320 + Math.random() * 360, 180 + Math.random() * 240),
      ),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, epoch]);

  if (!active || !scene) return null;

  return (
    <div
      aria-hidden="true"
      className="ora-overlay pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      {/* fissures across the viewport */}
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {scene.cracks.map((pts, i) => (
          <g key={i}>
            <polyline
              points={pts}
              pathLength="1"
              fill="none"
              stroke="#f4e9cd"
              strokeWidth="7"
              opacity="0.3"
              className="crack-draw"
              style={{ animationDelay: `${i * 0.05}s` }}
            />
            <polyline
              points={pts}
              pathLength="1"
              fill="none"
              stroke="#0a0703"
              strokeWidth="3.5"
              className="crack-draw"
              style={{ animationDelay: `${i * 0.05}s` }}
            />
          </g>
        ))}
      </svg>

      {/* punch barrage */}
      {!reduced &&
        scene.fists.map((f, i) => (
          <div
            key={i}
            className="ora-fist w-24 md:w-32"
            style={{
              left: `${f.left}%`,
              top: `${f.top}%`,
              animationDelay: `${f.delay}s`,
              "--dx": `${f.dx}px`,
              "--dy": `${f.dy}px`,
              "--rot": `${f.rot}deg`,
              "--s": f.s,
            }}
          >
            <Fist flip={f.flip} glow={f.glow} />
          </div>
        ))}

      {/* the war cry */}
      <div className="absolute inset-0 flex items-center justify-center gap-3 md:gap-6">
        {ORA_WORDS.map((w, i) => (
          <span
            key={i}
            className="ora-word text-[clamp(2.6rem,10vw,7rem)]"
            style={{
              "--rot": `${w.rot}deg`,
              "--glow": w.glow,
              animationDelay: `${w.delay}s`,
            }}
          >
            ORA
          </span>
        ))}
      </div>
    </div>
  );
}
