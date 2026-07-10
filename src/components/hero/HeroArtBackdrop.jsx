import { useEffect, useRef, useState } from "react";
import { asset } from "../../utils/asset.js";

/**
 * Optional painted backdrop for the hero. Drop an image at /public/banner.jpg
 * and it replaces the procedural sun/horizon scene: warm sepia grade, slow
 * Ken Burns drift, pulsating glow over the painted sun, and top/bottom fades
 * so the poster type and torn divider stay readable. If the file is absent,
 * this renders nothing and the SVG scene takes over.
 */
export default function HeroArtBackdrop({ onStatusChange }) {
  const [status, setStatus] = useState("loading"); // loading | ok | missing
  const imgRef = useRef(null);

  const set = (s) => {
    setStatus(s);
    onStatusChange?.(s === "ok");
  };

  // cached images can finish before React attaches onLoad — check on mount
  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete) {
      set(img.naturalWidth > 0 ? "ok" : "missing");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (status === "missing") return null;

  return (
    <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
      <img
        ref={imgRef}
        src={asset("banner.jpg")}
        alt=""
        draggable="false"
        onLoad={() => set("ok")}
        onError={() => set("missing")}
        className={`hero-art h-full w-full object-cover object-[48%_55%] transition-opacity duration-1000 ${
          status === "ok" ? "opacity-100" : "opacity-0"
        }`}
      />
      {status === "ok" && (
        <>
          {/* warm grade so the art sits in the site's sepia palette */}
          <div className="absolute inset-0 bg-[#8a5426]/25 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_100%,rgba(255,170,60,0.18),transparent_65%)]" />
          {/* fades for the kicker text (top) and torn divider (bottom) */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/70 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink/80 to-transparent" />
          {/* pulsating glow anchored over the painted sunset behind the mountains */}
          <div className="sun-glow absolute left-1/2 top-[46%] h-[52vmin] w-[52vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        </>
      )}
    </div>
  );
}
