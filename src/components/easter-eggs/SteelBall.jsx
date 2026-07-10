import { useRef } from "react";
import { asset } from "../../utils/asset.js";

const TWO_TURNS = Math.PI * 4;

/**
 * Easter egg #1 — Gyro's steel ball, parked in the bottom-left corner.
 * Drag it in circles (two full turns) or tap it three times fast to make
 * the whole viewport ride the Golden Spin.
 */
export default function SteelBall({ onSpin }) {
  const btnRef = useRef(null);
  const rotRef = useRef(null);
  const s = useRef({
    dragging: false,
    lastA: 0,
    spun: 0,
    visual: 0,
    downX: 0,
    downY: 0,
    moved: 0,
    clicks: [],
  }).current;

  const angleAt = (e) => {
    const r = btnRef.current.getBoundingClientRect();
    return Math.atan2(
      e.clientY - (r.top + r.height / 2),
      e.clientX - (r.left + r.width / 2),
    );
  };

  const fire = () => {
    s.spun = 0;
    s.clicks = [];
    onSpin();
  };

  const onPointerDown = (e) => {
    try {
      btnRef.current.setPointerCapture(e.pointerId);
    } catch {
      /* pointer already released (e.g. synthetic events) — tracking still works */
    }
    s.dragging = true;
    s.spun = 0;
    s.moved = 0;
    s.downX = e.clientX;
    s.downY = e.clientY;
    s.lastA = angleAt(e);
  };

  const onPointerMove = (e) => {
    if (!s.dragging) return;
    const a = angleAt(e);
    let d = a - s.lastA;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    s.lastA = a;
    s.spun += Math.abs(d);
    s.visual += d;
    s.moved = Math.max(
      s.moved,
      Math.hypot(e.clientX - s.downX, e.clientY - s.downY),
    );
    if (rotRef.current) {
      rotRef.current.style.transform = `rotate(${s.visual}rad)`;
    }
    if (s.spun > TWO_TURNS) {
      s.dragging = false;
      fire();
    }
  };

  const onPointerUp = () => {
    s.dragging = false;
  };

  const onClick = () => {
    if (s.moved > 24) return; // that was a drag, not a tap
    const now = performance.now();
    s.clicks = [...s.clicks.filter((t) => now - t < 900), now];
    if (s.clicks.length >= 3) fire();
  };

  return (
    <button
      ref={btnRef}
      type="button"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={onClick}
      aria-label="Gyro's steel ball — spin it in circles, or tap it three times"
      className="group fixed bottom-5 left-5 z-[75] h-14 w-14 rounded-full opacity-85 transition-opacity hover:opacity-100"
      style={{ touchAction: "none" }}
    >
      <span className="steel-ball-idle block h-full w-full overflow-hidden rounded-full border-2 border-ink/70 shadow-[0_2px_12px_rgba(0,0,0,.65)]">
        <span ref={rotRef} className="block h-full w-full will-change-transform">
          <img
            src={asset("ball.jpg")}
            alt=""
            draggable="false"
            className="h-full w-full scale-[1.18] rounded-full object-cover"
          />
        </span>
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/2 left-full ml-3 translate-y-1/2 whitespace-nowrap font-slab text-base tracking-widest text-gold-bright opacity-0 transition-opacity delay-500 duration-300 group-hover:opacity-90"
      >
        Spin it, nyoho~
      </span>
    </button>
  );
}
