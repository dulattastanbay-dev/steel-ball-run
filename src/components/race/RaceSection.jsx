import { useEffect, useRef, useState } from "react";
import RaceMap from "./RaceMap.jsx";
import StageModal from "./StageModal.jsx";
import TornDivider from "../fx/TornDivider.jsx";
import usePrefersReducedMotion from "../../hooks/usePrefersReducedMotion.js";

const TOTAL_MILES = 3700;

/**
 * "The Race" — vertical scroll is hijacked into a horizontal ride across the
 * 1890 route map. The section wrapper is tall; a sticky viewport pins the
 * map and scroll progress pans the track, draws the trail and reveals the
 * checkpoints. With prefers-reduced-motion the map becomes a plain
 * horizontally swipeable strip, fully drawn.
 */
export default function RaceSection() {
  const reduced = usePrefersReducedMotion();
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const mileRef = useRef(null);
  const mapApi = useRef(null);
  const [stage, setStage] = useState(null);

  useEffect(() => {
    if (reduced) return;
    const wrap = wrapRef.current;
    const track = trackRef.current;

    // scroll length = horizontal shift + breathing room
    const setHeights = () => {
      const shift = Math.max(0, track.scrollWidth - window.innerWidth);
      wrap.style.height = `${shift + window.innerHeight * 1.6}px`;
    };
    setHeights();

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / total));
      const shift = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = `translate3d(${(-p * shift).toFixed(1)}px,0,0)`;
      mapApi.current?.setProgress(p);
      if (barRef.current) barRef.current.style.width = `${(p * 100).toFixed(2)}%`;
      if (mileRef.current) {
        mileRef.current.textContent = String(Math.round(p * TOTAL_MILES));
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      setHeights();
      onScroll();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (raf) cancelAnimationFrame(raf);
      wrap.style.height = "";
    };
  }, [reduced]);

  return (
    <section id="race" ref={wrapRef} className="relative bg-parchment text-sepia-900">
      <div
        className={
          reduced
            ? "relative overflow-hidden pb-24 pt-16"
            : "sticky top-0 h-dvh overflow-hidden"
        }
      >
        {/* the panning map track */}
        <div
          ref={trackRef}
          className={
            reduced
              ? "h-[70vh] overflow-x-auto"
              : "race-track"
          }
        >
          <RaceMap api={mapApi} onStage={setStage} reduced={reduced} />
        </div>

        {/* dust rolling over the trail */}
        {!reduced && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="race-fog-a" />
            <div className="race-fog-b" />
          </div>
        )}

        {/* header */}
        <header className="pointer-events-none absolute left-6 top-6 md:left-10 md:top-8">
          <p className="font-slab text-lg tracking-[0.3em] text-sepia-600 md:text-2xl">
            THE GREAT AMERICAN RACE
          </p>
          <h2 className="font-western text-4xl text-sepia-900 md:text-6xl">
            THE RACE
          </h2>
          <p className="mt-1 font-slab text-base tracking-[0.2em] text-sepia-700 md:text-xl">
            SAN DIEGO ✦ 6,000 KM ✦ NEW YORK
          </p>
        </header>

        {/* progress: miles ridden */}
        {!reduced && (
          <div className="pointer-events-none absolute inset-x-6 bottom-6 md:inset-x-10 md:bottom-8">
            <div className="flex items-end justify-between font-slab tracking-[0.2em] text-sepia-700">
              <span className="text-sm md:text-base">
                MILE <span ref={mileRef}>0</span> OF {TOTAL_MILES.toLocaleString("en-US")}
              </span>
              <span className="text-sm md:text-base">SCROLL TO RIDE</span>
            </div>
            <div className="mt-2 h-[6px] border-2 border-sepia-800/70 bg-parchment-dark/60">
              <div ref={barRef} className="h-full w-0 bg-gold" />
            </div>
          </div>
        )}
      </div>

      <StageModal stage={stage} onClose={() => setStage(null)} />

      <TornDivider
        fill="var(--color-sepia-900)"
        className="absolute inset-x-0 bottom-0 z-10"
      />
    </section>
  );
}
