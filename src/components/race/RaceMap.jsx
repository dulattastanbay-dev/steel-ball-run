import { useEffect, useRef } from "react";
import { STAGES, TRAIL_D } from "./stages.js";

const VB_W = 6800;
const VB_H = 1000;

const INK = "#3a2812";
const INK_MID = "rgba(90,64,31,0.6)";
const INK_SOFT = "rgba(90,64,31,0.32)";

/**
 * The 1890 route map: a ~6.8:1 parchment strip of hand-drawn terrain.
 * Exposes `api.current.setProgress(p)` — it reveals the dotted trail through
 * a mask, walks the rider along the path and un-fogs passed checkpoints.
 * All progress writes go straight to the DOM; React never re-renders here.
 */
export default function RaceMap({ api, onStage, reduced }) {
  const trailRef = useRef(null);
  const maskRef = useRef(null);
  const riderRef = useRef(null);
  const markersRef = useRef([]);
  const fracsRef = useRef([]);

  useEffect(() => {
    const path = trailRef.current;
    const L = path.getTotalLength();

    // x is monotonic along the trail, so binary-search the length fraction
    const fracAtX = (targetX) => {
      let lo = 0;
      let hi = 1;
      for (let i = 0; i < 26; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid * L).x < targetX) lo = mid;
        else hi = mid;
      }
      return (lo + hi) / 2;
    };

    STAGES.forEach((s, i) => {
      const f = fracAtX(s.x);
      fracsRef.current[i] = f;
      const pt = path.getPointAtLength(f * L);
      markersRef.current[i]?.setAttribute(
        "transform",
        `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)})`,
      );
    });

    const setProgress = (p) => {
      if (maskRef.current) {
        maskRef.current.style.strokeDashoffset = String(1 - p);
      }
      const tip = path.getPointAtLength(p * L);
      const ahead = path.getPointAtLength(Math.min(L, p * L + 40));
      const ang =
        (Math.atan2(ahead.y - tip.y, ahead.x - tip.x) * 180) / Math.PI;
      riderRef.current?.setAttribute(
        "transform",
        `translate(${tip.x.toFixed(1)},${tip.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(-0.62,0.62) translate(-130,-118)`,
      );
      markersRef.current.forEach((el, i) => {
        el?.classList.toggle("cp-on", p > fracsRef.current[i] - 0.04);
      });
    };

    api.current = { setProgress };
    setProgress(reduced ? 1 : 0);
  }, [api, reduced]);

  const open = (s) => onStage(s);

  return (
    <svg
      className="race-map"
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      style={{ height: "100%", aspectRatio: `${VB_W} / ${VB_H}` }}
      aria-label="Map of the Steel Ball Run race route from San Diego to New York, 1890"
      role="group"
    >
      <defs>
        <mask id="trail-reveal" maskUnits="userSpaceOnUse">
          <path
            ref={maskRef}
            d={TRAIL_D}
            pathLength="1"
            fill="none"
            stroke="#fff"
            strokeWidth="34"
            strokeDasharray="1"
            strokeDashoffset="1"
            strokeLinecap="round"
          />
        </mask>
        <g id="race-cactus" fill="none" stroke={INK} strokeLinecap="round">
          <path d="M0,0 L0,-64" strokeWidth="14" />
          <path d="M0,-30 C-16,-30 -18,-44 -18,-58" strokeWidth="10" />
          <path d="M0,-42 C15,-42 17,-53 17,-67" strokeWidth="10" />
        </g>
        <g id="race-rider">
          <path
            d="M186,54 C210,42 232,38 250,44 C234,50 214,60 196,68 C190,62 187,58 186,54 Z"
            fill="currentColor"
          />
          <path
            d="M172,78 L212,90 L246,96 M164,84 L198,106 L226,118 M78,82 L46,90 L12,94 M86,88 L64,104 L44,114"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M76,52 C96,42 130,40 162,44 C180,47 194,56 192,70 C190,80 180,88 164,91 C134,97 104,96 88,92 C70,87 64,66 76,52 Z"
            fill="currentColor"
          />
          <path
            d="M92,50 C78,42 64,30 52,16 L24,40 L20,48 L26,52 L42,47 C52,44 58,50 64,58 C72,68 78,76 86,84 C92,74 94,60 92,50 Z"
            fill="currentColor"
          />
          <path
            d="M50,17 L45,5 M56,16 L54,4"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M142,46 C140,28 128,18 112,13 L104,23 C118,29 127,38 130,50 Z"
            fill="currentColor"
          />
          <circle cx="100" cy="11" r="8" fill="currentColor" />
          <path
            d="M110,20 C96,26 86,34 76,44"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M138,50 L122,64 L134,78"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </defs>

      {/* ---- old-map dressing ---------------------------------------- */}
      {/* faded meridians */}
      <g stroke={INK_SOFT} strokeWidth="2" strokeDasharray="8 16">
        <line x1="1700" y1="80" x2="1660" y2="930" />
        <line x1="3400" y1="70" x2="3400" y2="940" />
        <line x1="5100" y1="80" x2="5140" y2="930" />
      </g>

      {/* compass rose */}
      <g transform="translate(520,210)" stroke={INK} fill="none">
        <circle r="52" strokeWidth="3" />
        <circle r="40" strokeWidth="1.5" strokeDasharray="4 6" />
        <path d="M0,-46 L10,0 L0,46 L-10,0 Z" fill={INK} stroke="none" />
        <path d="M-46,0 L0,-8 L46,0 L0,8 Z" fill={INK_MID} stroke="none" />
        <text
          y="-62"
          textAnchor="middle"
          fill={INK}
          className="font-slab"
          fontSize="30"
        >
          N
        </text>
      </g>

      {/* pacific ocean, far west */}
      <g stroke={INK_MID} strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M20,360 C55,350 75,370 110,360 M30,470 C65,460 85,480 120,470 M15,590 C50,580 70,600 105,590 M35,700 C70,690 90,710 125,700 M25,810 C60,800 80,820 115,810" />
      </g>
      <text
        transform="translate(85,540) rotate(-90)"
        textAnchor="middle"
        fill={INK_SOFT}
        className="font-slab"
        fontSize="34"
        letterSpacing="8"
      >
        PACIFIC
      </text>

      {/* start banner */}
      <g stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round">
        <line x1="180" y1="700" x2="180" y2="545" />
        <line x1="320" y1="700" x2="320" y2="545" />
        <rect x="168" y="510" width="164" height="44" fill="#c9a227" stroke={INK} strokeWidth="4" />
      </g>
      <text x="250" y="542" textAnchor="middle" fill={INK} className="font-slab" fontSize="30" letterSpacing="4">
        START
      </text>

      {/* desert: cacti + devil's palm */}
      <g color={INK}>
        <g transform="translate(940,780)"><use href="#race-cactus" /></g>
        <g transform="translate(1270,730) scale(0.75)" opacity="0.8">
          <use href="#race-cactus" />
        </g>
      </g>
      <g fill={INK_MID}>
        {/* the devil's palm — a hand of rock */}
        <path d="M1460,790 C1450,740 1452,700 1462,668 L1474,672 C1468,700 1468,730 1476,760 Z" />
        <path d="M1482,780 C1478,720 1484,668 1498,630 L1510,636 C1500,672 1496,720 1502,764 Z" />
        <path d="M1512,776 C1512,710 1522,656 1540,620 L1552,628 C1538,664 1530,714 1532,762 Z" />
        <path d="M1544,780 C1548,724 1560,678 1578,648 L1588,656 C1574,684 1564,726 1562,768 Z" />
        <path d="M1576,792 C1584,752 1596,720 1612,700 L1620,710 C1608,728 1598,758 1594,786 Z" />
        <path d="M1440,830 C1470,796 1560,790 1620,806 C1640,812 1646,830 1636,842 C1580,858 1480,856 1448,844 Z" />
      </g>
      <text x="1530" y="900" textAnchor="middle" fill={INK_SOFT} className="font-slab" fontSize="26" letterSpacing="4">
        DEVIL'S PALM
      </text>

      {/* mesas */}
      <g fill={INK_SOFT}>
        <path d="M1780,760 L1812,644 L1902,644 L1932,760 Z" />
        <path d="M1950,760 L1972,680 L2030,680 L2050,760 Z" />
      </g>

      {/* rockies */}
      <path
        d="M2240,760 L2400,470 L2520,610 L2660,420 L2790,650 L2910,480 L3060,760 Z"
        fill={INK_MID}
      />
      <path
        d="M2320,760 L2450,560 L2560,680 L2700,520 L2830,720 L2940,600 L3040,760 Z"
        fill={INK}
        opacity="0.75"
      />
      <g fill="#f4e9cd" opacity="0.9">
        <path d="M2400,470 L2428,522 L2372,522 Z" />
        <path d="M2660,420 L2692,478 L2628,478 Z" />
        <path d="M2910,480 L2936,528 L2884,528 Z" />
      </g>

      {/* kansas city */}
      <g fill={INK_MID}>
        <rect x="3640" y="700" width="52" height="60" />
        <rect x="3706" y="676" width="44" height="84" />
        <rect x="3762" y="708" width="58" height="52" />
        <path d="M3846,760 L3846,690 L3868,690 L3868,760 Z M3843,690 L3857,650 L3871,690 Z" />
      </g>
      <g stroke={INK_SOFT} strokeWidth="3" strokeLinecap="round">
        <path d="M3320,740 l18,-16 M3352,742 l14,-12 M3400,736 l18,-16 M3452,744 l14,-12 M3510,738 l16,-14" fill="none" />
      </g>

      {/* the mississippi */}
      <path
        d="M4210,90 C4180,260 4260,380 4230,520 C4200,660 4290,800 4260,950 L4330,950 C4360,800 4280,660 4310,520 C4340,380 4250,260 4285,90 Z"
        fill={INK_SOFT}
      />
      <g stroke={INK_MID} strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M4235,300 C4250,294 4262,306 4278,300 M4225,540 C4240,534 4252,546 4268,540 M4250,760 C4265,754 4277,766 4293,760" />
      </g>
      {/* steamboat */}
      <g fill={INK}>
        <path d="M4200,690 L4340,690 L4322,724 L4218,724 Z" />
        <rect x="4232" y="650" width="76" height="34" rx="3" />
        <rect x="4246" y="606" width="12" height="40" />
        <rect x="4276" y="606" width="12" height="40" />
        <circle cx="4330" cy="700" r="20" fill="none" stroke={INK} strokeWidth="5" />
      </g>

      {/* chicago */}
      <g fill={INK_MID}>
        <rect x="4650" y="630" width="56" height="130" />
        <rect x="4720" y="596" width="48" height="164" />
        <rect x="4782" y="646" width="62" height="114" />
        <rect x="4858" y="612" width="44" height="148" />
        <rect x="4916" y="662" width="54" height="98" />
      </g>
      <line x1="4744" y1="596" x2="4744" y2="560" stroke={INK} strokeWidth="4" />
      <path d="M4744,560 L4778,570 L4744,582 Z" fill="#c9a227" stroke={INK} strokeWidth="2" />

      {/* pines */}
      <g fill={INK_SOFT}>
        <path d="M5150,760 L5180,690 L5210,760 Z M5165,722 L5180,684 L5195,722 Z" />
        <path d="M5240,764 L5266,704 L5292,764 Z" />
        <path d="M5320,758 L5352,680 L5384,758 Z M5336,716 L5352,676 L5368,716 Z" />
      </g>

      {/* philadelphia row houses + the bell */}
      <g fill={INK_MID}>
        <path d="M5480,760 L5480,700 L5510,682 L5540,700 L5540,760 Z" />
        <path d="M5548,760 L5548,694 L5578,676 L5608,694 L5608,760 Z" />
        <path d="M5616,760 L5616,702 L5646,684 L5676,702 L5676,760 Z" />
      </g>
      <g transform="translate(5720,700)">
        <path d="M-18,26 C-24,4 -14,-16 0,-16 C14,-16 24,4 18,26 Z" fill={INK} />
        <path d="M0,4 L5,22" stroke="#f4e9cd" strokeWidth="3" fill="none" />
        <rect x="-22" y="26" width="44" height="8" fill={INK} />
      </g>

      {/* new york: liberty, skyline, finish */}
      <g fill={INK_MID}>
        <rect x="6270" y="640" width="46" height="120" />
        <rect x="6330" y="600" width="52" height="160" />
        <rect x="6396" y="652" width="42" height="108" />
        <path d="M6450,760 L6450,620 L6470,586 L6490,620 L6490,760 Z" />
      </g>
      <g transform="translate(6220,700)" fill={INK}>
        <rect x="-16" y="30" width="32" height="26" />
        <path d="M-10,30 L-6,-24 L8,-24 L10,30 Z" />
        <path d="M4,-24 L22,-56 L28,-50 L12,-20 Z" />
        <circle cx="25" cy="-56" r="6" fill="#c9a227" />
        <path d="M-8,-28 L-14,-40 M-2,-30 L-4,-44 M6,-30 L10,-42" stroke={INK} strokeWidth="3" />
      </g>
      <g stroke={INK} strokeWidth="6" fill="none" strokeLinecap="round">
        <line x1="6560" y1="700" x2="6560" y2="545" />
        <line x1="6700" y1="700" x2="6700" y2="545" />
        <rect x="6548" y="510" width="164" height="44" fill="#c9a227" stroke={INK} strokeWidth="4" />
      </g>
      <text x="6630" y="542" textAnchor="middle" fill={INK} className="font-slab" fontSize="30" letterSpacing="3">
        FINISH
      </text>

      {/* ---- the trail ------------------------------------------------ */}
      {/* invisible measurement path */}
      <path ref={trailRef} d={TRAIL_D} fill="none" stroke="none" />
      {/* faint full route hint */}
      <path
        d={TRAIL_D}
        fill="none"
        stroke={INK_SOFT}
        strokeWidth="3"
        strokeDasharray="2 30"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* the dotted line that draws itself */}
      <g mask="url(#trail-reveal)">
        <path
          d={TRAIL_D}
          fill="none"
          stroke="#7a4a20"
          strokeWidth="9"
          strokeDasharray="0.1 30"
          strokeLinecap="round"
        />
      </g>

      {/* the rider, walking the trail */}
      <g ref={riderRef} color={INK} aria-hidden="true">
        <use href="#race-rider" />
      </g>

      {/* ---- checkpoints ---------------------------------------------- */}
      {STAGES.map((s, i) => (
        <g key={s.id} ref={(el) => (markersRef.current[i] = el)}>
          <g className="cp-fx">
            <g
              className="cp-inner"
              role="button"
              tabIndex={0}
              data-clink
              aria-label={`${s.name} — open stage details`}
              onClick={() => open(s)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  open(s);
                }
              }}
            >
              <circle r="64" fill="transparent" />
              <circle r="27" className="cp-ring" fill="none" />
              <circle r="15" className="cp-dot" />
              <text y="-92" textAnchor="middle" className="cp-tag">
                {s.tag}
              </text>
              <text y="-52" textAnchor="middle" className="cp-name">
                {s.name}
              </text>
            </g>
          </g>
        </g>
      ))}
    </svg>
  );
}
