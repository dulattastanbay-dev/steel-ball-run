import { useEffect, useState } from "react";

/** Rolls across the hero on load, then wanders back through every ~47s. */
export default function Tumbleweed() {
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setRunId((n) => n + 1), 47000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div
      key={runId}
      aria-hidden="true"
      className="tumbleweed-x pointer-events-none absolute bottom-[7%] left-0 z-10"
    >
      <div className="tumbleweed-bounce">
        <svg
          className="tumbleweed-spin h-14 w-14 md:h-20 md:w-20"
          viewBox="0 0 100 100"
          fill="none"
          stroke="#4a3416"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <circle cx="50" cy="50" r="44" opacity=".55" />
          <circle cx="50" cy="50" r="30" opacity=".5" />
          <path
            d="M50,6 C30,30 30,70 50,94 M50,6 C70,30 70,70 50,94 M6,50 C30,30 70,30 94,50 M6,50 C30,70 70,70 94,50 M20,20 C40,45 60,55 80,80 M80,20 C60,45 40,55 20,80"
            opacity=".8"
          />
        </svg>
      </div>
    </div>
  );
}
