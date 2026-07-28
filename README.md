# STEEL BALL RUN — Landing Page

A fan-made landing page for JoJo's Bizarre Adventure Part 7: *Steel Ball Run*.
1890s Western grit meets Araki's bizarre energy.
Yet only 4 Jojo characters on it. 
Two main vilians and two main heroes.
## Stack

- **Vite + React 19**
- **Tailwind CSS v4** (design tokens in `src/index.css` via `@theme`)
- **Framer Motion** (entrance choreography) + CSS keyframe animations (loops, GPU-bound `transform`/`opacity` only)
- **Lenis** smooth scrolling
- **Web Audio API** — every sound is synthesized in code (desert wind, boot-spur clinks, punch thuds); no audio files

## Run it

```bash
npm install
npm run dev
```

## Architecture

```
src/
├── App.jsx                    # warp/shake roots, Lenis, easter-egg triggers
├── index.css                  # design tokens + all keyframe animations
├── audio/AudioProvider.jsx    # synthesized sound engine + mute state
├── hooks/
│   ├── useOraCombo.js         # O-R-A key sequence listener
│   └── usePrefersReducedMotion.js
└── components/
    ├── hero/                  # Hero, HorizonScene, Tumbleweed, TrainSmoke
    ├── fx/                    # FilmGrain, TornDivider
    ├── ui/                    # MuteToggle
    ├── easter-eggs/           # SteelBall, GoldenSpiral, OraBarrage
    └── sections/              # RaceTeaser, ContendersTeaser, Footer
```

## Artwork assets (`public/`)

| File | Used for |
| --- | --- |
| `banner.jpg` | Hero backdrop (warm grade, Ken Burns drift, pulsating glow over the painted sunset). Delete it and the hero falls back to the fully procedural SVG scene — sun, jockey silhouettes, train and smoke. |
| `hero.webp` | Previous hero backdrop, kept as a spare (unused). |
| `gyro.jpg`, `johnny.jpg`, `diego.jpg`, `valentine.png` | Contender wanted-poster cards (3D mouse-tracking tilt + glare). |
| `ball.jpg` | The corner steel-ball easter egg (circular crop, spins while dragged). |
| `bizzare.jpg` | ゴゴ "menacing" symbols floating up on card hover (`mix-blend-multiply` drops the white background). |

## Build roadmap

- [x] **Leg 1 — Hero**: tumbleweed on load, train smoke, pulsating sun,
      galloping jockey silhouettes, Spin-shiver title, film grain, torn
      dividers, ambient audio + mute toggle
- [x] **Easter egg 1 — The Golden Spin**: drag the corner steel ball in
      circles (or tap it 3× fast) → golden-ratio spiral warp + color inversion
- [x] **Easter egg 2 — ORA ORA ORA**: type `O` `R` `A` → screenshake,
      viewport fissures, motion-blurred punch barrage
- [x] **Leg 3 (partial) — The Contenders**: wanted-poster cards for all four
      riders with 3D mouse-tracking tilt, glare sweep and ゴゴ menacing hover
      aura
- [x] **Leg 2 — The Race**: scroll-pinned horizontal ride across a hand-drawn
      1890 route map — self-drawing dotted trail, a rider galloping along it,
      checkpoints emerging from rolling dust, saloon-card stage modals
      (reduced-motion fallback: plain swipeable strip, fully drawn)
- [ ] **Leg 3 (rest)**: Gyro's teeth glint, Johnny's nail-bullet particles,
      D4C cursor-deflection barrier on Valentine's card (egg 3)
- [ ] **Leg 4 — Remaining eggs**: Pizza Mozzarella musical staff (egg 4),
      rapid-scroll horse stampede (egg 5)

## Accessibility & performance notes

- All looping animations run on `transform`/`opacity` with `will-change`
  hints; heavy layers use `translate3d` for compositor promotion.
- `prefers-reduced-motion` disables the warp, shake, barrage and ambient
  loops (CSS global kill + JS gating + `MotionConfig reducedMotion="user"`).
- Sound is opt-in (muted by default) — browsers require a gesture anyway.
