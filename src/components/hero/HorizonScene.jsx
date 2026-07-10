/**
 * Silhouette layer at the bottom of the hero: mesas, dunes, cacti, three
 * galloping jockeys and a distant train — all pure SVG, no image assets.
 * The horse faces left in its own coordinates; riders are mirrored with
 * scale(-s, s) so the race runs west → east.
 */
export default function HorizonScene({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 340"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <g id="sbr-rider">
          {/* tail, streaming back */}
          <path
            d="M186,54 C210,42 232,38 250,44 C234,50 214,60 196,68 C190,62 187,58 186,54 Z"
            fill="currentColor"
          />
          {/* hind legs, full extension backward */}
          <path
            d="M172,78 L212,90 L246,96"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M164,84 L198,106 L226,118"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* front legs, reaching forward */}
          <path
            d="M78,82 L46,90 L12,94"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M86,88 L64,104 L44,114"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* body: deep chest, saddle dip, rounded croup */}
          <path
            d="M76,52 C96,42 130,40 162,44 C180,47 194,56 192,70 C190,80 180,88 164,91 C134,97 104,96 88,92 C70,87 64,66 76,52 Z"
            fill="currentColor"
          />
          {/* neck and head, dipped forward at a gallop */}
          <path
            d="M92,50 C78,42 64,30 52,16 L24,40 L20,48 L26,52 L42,47 C52,44 58,50 64,58 C72,68 78,76 86,84 C92,74 94,60 92,50 Z"
            fill="currentColor"
          />
          {/* ears */}
          <path
            d="M50,17 L45,5 M56,16 L54,4"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* jockey crouched over the withers */}
          <path
            d="M142,46 C140,28 128,18 112,13 L104,23 C118,29 127,38 130,50 Z"
            fill="currentColor"
          />
          <circle cx="100" cy="11" r="8" fill="currentColor" />
          <path
            d="M92,7 L81,9"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
          />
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
        <g id="sbr-cactus" fill="none" stroke="currentColor" strokeLinecap="round">
          <path d="M0,0 L0,-56" strokeWidth="12" />
          <path d="M0,-26 C-14,-26 -16,-38 -16,-50" strokeWidth="9" />
          <path d="M0,-36 C13,-36 15,-46 15,-58" strokeWidth="9" />
        </g>
      </defs>

      {/* far mesas */}
      <g fill="#3b2410" opacity="0.5">
        <path d="M-20,238 L60,168 L150,168 L214,238 Z" />
        <path d="M240,238 L300,192 L360,192 L410,238 Z" />
        <path d="M1060,238 L1130,178 L1236,178 L1310,238 Z" />
        <path d="M1330,238 L1380,200 L1460,200 L1460,238 Z" />
      </g>

      {/* mid dunes */}
      <path
        d="M0,252 C220,228 430,246 660,250 C920,256 1160,236 1440,250 L1440,340 L0,340 Z"
        fill="#241505"
        opacity="0.85"
      />

      {/* foreground ground */}
      <path
        d="M0,272 C240,262 480,276 720,272 C960,268 1200,278 1440,270 L1440,340 L0,340 Z"
        fill="#150c04"
      />

      {/* cacti */}
      <g color="#0f0902">
        <g transform="translate(120,296)">
          <use href="#sbr-cactus" />
        </g>
        <g transform="translate(1352,300) scale(0.8)">
          <use href="#sbr-cactus" />
        </g>
        <g transform="translate(240,290) scale(0.55)" opacity="0.8">
          <use href="#sbr-cactus" />
        </g>
      </g>

      {/* distant train, right horizon */}
      <g fill="#1a1006" transform="translate(1195,272)">
        <rect x="18" y="-26" width="64" height="22" rx="3" />
        <rect x="4" y="-22" width="18" height="18" rx="4" />
        <path d="M10,-22 L8,-40 L24,-40 L22,-22 Z" />
        <rect x="62" y="-42" width="22" height="38" rx="2" />
        <rect x="90" y="-24" width="52" height="20" rx="2" />
        <rect x="148" y="-24" width="52" height="20" rx="2" />
        <circle cx="22" cy="0" r="7" />
        <circle cx="44" cy="0" r="7" />
        <circle cx="66" cy="0" r="7" />
        <circle cx="100" cy="0" r="6" />
        <circle cx="130" cy="0" r="6" />
        <circle cx="158" cy="0" r="6" />
        <circle cx="188" cy="0" r="6" />
        <path d="M6,-8 L-8,2 L6,2 Z" />
      </g>

      {/* the contenders, riding against the sun */}
      <g color="#160d05">
        <g transform="translate(560,238) scale(-0.42,0.42)" opacity="0.82">
          <g className="gallop gallop-c">
            <use href="#sbr-rider" />
          </g>
        </g>
        <g transform="translate(724,224) scale(-0.55,0.55)">
          <g className="gallop gallop-a">
            <use href="#sbr-rider" />
          </g>
        </g>
        <g transform="translate(952,230) scale(-0.62,0.62)">
          <g className="gallop gallop-b">
            <use href="#sbr-rider" />
          </g>
        </g>
      </g>
    </svg>
  );
}
