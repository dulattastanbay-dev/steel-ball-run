import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

const Ctx = createContext(null);

export const useAudio = () => useContext(Ctx);

/**
 * Every sound on the site is synthesized with the Web Audio API — no files:
 *  - wind:  looping brown noise through a lowpass, gusts via a slow LFO
 *  - clink: two detuned triangle pings, echoed once ("chink-chink" of a spur)
 *  - thud:  110→45Hz sine drop for punch impacts
 *  - whoosh: bandpass-swept noise for the Spin warp
 */
function makeEngine() {
  const AC = window.AudioContext || window.webkitAudioContext;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0.8;
  master.connect(ctx.destination);

  const len = ctx.sampleRate * 4;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.02 * white) / 1.02;
    data[i] = last * 3.5;
  }

  const wind = ctx.createBufferSource();
  wind.buffer = buf;
  wind.loop = true;
  const windFilter = ctx.createBiquadFilter();
  windFilter.type = "lowpass";
  windFilter.frequency.value = 420;
  windFilter.Q.value = 0.8;
  const windGain = ctx.createGain();
  windGain.gain.value = 0;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.07;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.02;
  lfo.connect(lfoGain);
  lfoGain.connect(windGain.gain);
  wind.connect(windFilter);
  windFilter.connect(windGain);
  windGain.connect(master);
  wind.start();
  lfo.start();

  const windTo = (v) => {
    windGain.gain.cancelScheduledValues(ctx.currentTime);
    windGain.gain.setValueAtTime(windGain.gain.value, ctx.currentTime);
    windGain.gain.linearRampToValueAtTime(v, ctx.currentTime + 1.2);
  };

  const clinkOnce = (when, vol) => {
    const t = ctx.currentTime + when;
    [2600, 4100].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = "triangle";
      o.frequency.value = f * (1 + Math.random() * 0.02);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol * (i ? 0.5 : 1), t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
      o.connect(g);
      g.connect(master);
      o.start(t);
      o.stop(t + 0.2);
    });
  };

  const clink = () => {
    clinkOnce(0, 0.12);
    clinkOnce(0.08, 0.07);
  };

  const thud = (when = 0, vol = 0.5) => {
    const t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g);
    g.connect(master);
    o.start(t);
    o.stop(t + 0.2);
  };

  const oraBarrage = () => {
    for (let i = 0; i < 12; i++) thud(i * 0.085, 0.3 + Math.random() * 0.15);
    thud(1.1, 0.55);
  };

  const spinWhoosh = () => {
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(240, t);
    bp.frequency.exponentialRampToValueAtTime(1400, t + 2.2);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.22, t + 0.35);
    g.gain.linearRampToValueAtTime(0.0001, t + 2.9);
    src.connect(bp);
    bp.connect(g);
    g.connect(master);
    src.start(t);
    src.stop(t + 3);
  };

  return { ctx, windTo, clink, thud, oraBarrage, spinWhoosh };
}

export function AudioProvider({ children }) {
  const [muted, setMuted] = useState(true);
  const engineRef = useRef(null);
  const mutedRef = useRef(true);

  const toggle = useCallback(() => {
    const next = !mutedRef.current;
    mutedRef.current = next;
    setMuted(next);
    if (!next) {
      if (!engineRef.current) engineRef.current = makeEngine();
      engineRef.current.ctx.resume();
      engineRef.current.windTo(0.05);
      engineRef.current.clink();
    } else {
      engineRef.current?.windTo(0);
    }
  }, []);

  const guarded = useCallback(
    (fn) =>
      (...args) => {
        if (mutedRef.current || !engineRef.current) return;
        engineRef.current[fn](...args);
      },
    [],
  );

  // boot-spur clink on every button / link press
  useEffect(() => {
    const onClick = (e) => {
      if (mutedRef.current || !engineRef.current) return;
      if (e.target.closest?.("button, a, [data-clink]")) {
        engineRef.current.clink();
      }
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  const api = useMemo(
    () => ({
      muted,
      toggle,
      clink: guarded("clink"),
      oraBarrage: guarded("oraBarrage"),
      spinWhoosh: guarded("spinWhoosh"),
    }),
    [muted, toggle, guarded],
  );

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
