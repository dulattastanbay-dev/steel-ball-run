import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";

import { AudioProvider, useAudio } from "./audio/AudioProvider.jsx";
import Hero from "./components/hero/Hero.jsx";
import RaceSection from "./components/race/RaceSection.jsx";
import Contenders from "./components/sections/Contenders.jsx";
import Footer from "./components/sections/Footer.jsx";
import FilmGrain from "./components/fx/FilmGrain.jsx";
import MuteToggle from "./components/ui/MuteToggle.jsx";
import SteelBall from "./components/easter-eggs/SteelBall.jsx";
import GoldenSpiral from "./components/easter-eggs/GoldenSpiral.jsx";
import OraBarrage from "./components/easter-eggs/OraBarrage.jsx";
import useOraCombo from "./hooks/useOraCombo.js";
import usePrefersReducedMotion from "./hooks/usePrefersReducedMotion.js";

const WARP_MS = 3050;
const ORA_MS = 1900;

function Site() {
  const audio = useAudio();
  const reduced = usePrefersReducedMotion();

  const [warping, setWarping] = useState(false);
  const [oraActive, setOraActive] = useState(false);
  const [oraEpoch, setOraEpoch] = useState(0);
  const warpLock = useRef(false);
  const oraLock = useRef(false);

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.09 });
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onAnchor = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a) return;
      const el = document.querySelector(a.getAttribute("href"));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -8 });
    };
    document.addEventListener("click", onAnchor);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onAnchor);
      lenis.destroy();
    };
  }, [reduced]);

  const triggerWarp = useCallback(() => {
    if (warpLock.current) return;
    warpLock.current = true;
    setWarping(true);
    audio.spinWhoosh();
    document.documentElement.classList.add("warp-lock");
    setTimeout(() => {
      setWarping(false);
      warpLock.current = false;
      document.documentElement.classList.remove("warp-lock");
    }, WARP_MS);
  }, [audio]);

  const triggerOra = useCallback(() => {
    if (oraLock.current) return;
    oraLock.current = true;
    setOraEpoch((n) => n + 1);
    setOraActive(true);
    audio.oraBarrage();
    setTimeout(() => {
      setOraActive(false);
      oraLock.current = false;
    }, ORA_MS);
  }, [audio]);

  useOraCombo(triggerOra);

  return (
    <>
      <div id="warp-root" className={warping && !reduced ? "golden-warp" : ""}>
        <div id="shake-root" className={oraActive && !reduced ? "is-shaking" : ""}>
          <Hero />
          <RaceSection />
          <Contenders />
          <Footer />
        </div>
      </div>

      <GoldenSpiral active={warping} />
      <OraBarrage active={oraActive} epoch={oraEpoch} reduced={reduced} />
      <SteelBall onSpin={triggerWarp} />
      <MuteToggle />
      <FilmGrain />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AudioProvider>
        <Site />
      </AudioProvider>
    </MotionConfig>
  );
}
