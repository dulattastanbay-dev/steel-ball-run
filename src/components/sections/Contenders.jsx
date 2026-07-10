import { useRef } from "react";
import TornDivider from "../fx/TornDivider.jsx";
import { asset } from "../../utils/asset.js";

const CONTENDERS = [
  {
    name: "GYRO ZEPPELI",
    epithet: "Rider of the Spin",
    flavor: "Executioner of the Kingdom of Naples. Smiles with gold.",
    img: "gyro.jpg",
    pos: "50% 16%",
  },
  {
    name: "JOHNNY JOESTAR",
    epithet: "The Crippled Genius",
    flavor: "The jockey who stood up — and traced the Golden Rectangle.",
    img: "johnny.jpg",
    pos: "50% 30%",
  },
  {
    name: "DIEGO BRANDO",
    epithet: "The Fastest in Britain",
    flavor: "Something scaly rides with him.",
    img: "diego.jpg",
    pos: "50% 10%",
  },
  {
    name: "FUNNY VALENTINE",
    epithet: "The Patriot",
    flavor: "He who takes the napkin first.",
    img: "valentine.png",
    pos: "50% 30%",
  },
];

/**
 * 3D mouse-tracking tilt. Writes transform + glare position straight to the
 * element (no re-renders) so it stays smooth at 60fps.
 */
function TiltCard({ children }) {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${(px * 14).toFixed(2)}deg) rotateX(${(-py * 12).toFixed(2)}deg) translateY(-6px)`;
    el.style.setProperty("--gx", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((py + 0.5) * 100).toFixed(1)}%`);
  };

  const onLeave = () => {
    ref.current.style.transform = "";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="tilt-card group relative h-full"
    >
      {children}
      <div
        aria-hidden="true"
        className="poster-glare pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </div>
  );
}

/** ゴゴ — the menacing aura, revealed on hover. multiply drops the white bg. */
function Menacing({ className, style }) {
  return (
    <img
      src={asset("bizzare.jpg")}
      alt=""
      aria-hidden="true"
      draggable="false"
      className={`menacing pointer-events-none absolute mix-blend-multiply opacity-0 transition-opacity duration-300 group-hover:opacity-90 ${className}`}
      style={style}
    />
  );
}

export default function Contenders() {
  return (
    <section
      id="contenders"
      className="relative bg-sepia-900 px-6 pb-32 pt-20 text-parchment"
    >
      <div className="mx-auto max-w-6xl text-center">
        <p className="font-slab text-2xl tracking-[0.3em] text-gold">
          DEAD OR ALIVE
        </p>
        <h2 className="mt-3 font-western text-5xl text-parchment-light md:text-6xl">
          THE CONTENDERS
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {CONTENDERS.map((c) => (
            <TiltCard key={c.name}>
              <article className="flex h-full flex-col border-4 border-double border-sepia-800 bg-parchment-light p-4 text-left text-sepia-900 shadow-[8px_8px_0_rgba(0,0,0,.45)]">
                <p className="font-slab text-sm tracking-[0.28em] text-sepia-600">
                  S·B·R OFFICIAL ENTRY
                </p>
                <div className="relative mt-3 aspect-[2/3] overflow-hidden border-2 border-sepia-800 bg-parchment-dark">
                  {c.img ? (
                    <img
                      src={asset(c.img)}
                      alt={c.name}
                      loading="lazy"
                      draggable="false"
                      className="h-full w-full object-cover [filter:sepia(.15)_contrast(1.03)]"
                      style={{ objectPosition: c.pos }}
                    />
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-4 p-4 text-center">
                      <span className="font-western text-7xl text-sepia-700/60">
                        ?
                      </span>
                      <span className="-rotate-6 border-2 border-sepia-700 px-3 py-1 font-slab text-sm tracking-[0.2em] text-sepia-700">
                        {c.stamp}
                      </span>
                    </div>
                  )}
                  <Menacing className="-right-3 top-0 w-20" />
                  <Menacing
                    className="-left-2 bottom-1 w-16"
                    style={{ "--mr": "8deg", "--mf": -1, animationDelay: ".35s" }}
                  />
                </div>
                <h3 className="mt-4 font-western text-2xl leading-tight">
                  {c.name}
                </h3>
                <p className="mt-1 font-slab text-lg tracking-widest text-sepia-700">
                  {c.epithet}
                </p>
                <p className="mt-auto pt-3 text-sm text-sepia-800/80">
                  {c.flavor}
                </p>
              </article>
            </TiltCard>
          ))}
        </div>

        <p className="mt-10 text-parchment/60">
          Tip your hat to a rider — the posters lean into the light.
        </p>
      </div>
      <TornDivider
        fill="var(--color-ink)"
        className="absolute inset-x-0 bottom-0"
      />
    </section>
  );
}
