import { useState } from "react";
import { motion } from "framer-motion";
import HorizonScene from "./HorizonScene.jsx";
import HeroArtBackdrop from "./HeroArtBackdrop.jsx";
import Tumbleweed from "./Tumbleweed.jsx";
import TrainSmoke from "./TrainSmoke.jsx";
import TornDivider from "../fx/TornDivider.jsx";

const titleContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.045, delayChildren: 0.5 } },
};

const titleLetter = {
  hidden: { y: 70, opacity: 0, rotate: -8 },
  show: {
    y: 0,
    opacity: 1,
    rotate: 0,
    transition: { type: "spring", stiffness: 320, damping: 22 },
  },
};

function TitleWord({ word }) {
  return (
    <span className="inline-block whitespace-nowrap">
      {word.split("").map((ch, i) => (
        <motion.span
          key={i}
          variants={titleLetter}
          className="inline-block will-change-transform"
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  // true once /hero-bg.jpg has loaded; the procedural scene yields to the art
  const [artActive, setArtActive] = useState(false);

  return (
    <section className="hero-sky relative flex min-h-dvh flex-col items-center justify-center overflow-hidden">
      <HeroArtBackdrop onStatusChange={setArtActive} />

      {!artActive && (
        <>
          {/* pulsating setting sun */}
          <div
            aria-hidden="true"
            className="absolute bottom-[10%] left-1/2 z-0 -translate-x-1/2"
          >
            <div className="sun-disc h-[46vmin] w-[46vmin] rounded-full" />
          </div>

          <HorizonScene className="absolute inset-x-0 bottom-0 z-10 h-[46vh] w-full" />
          <TrainSmoke />
        </>
      )}
      <Tumbleweed />

      {/* WANTED-poster title block */}
      <div className="relative z-20 flex -translate-y-[6vh] flex-col items-center px-4 text-center">
        {/* soft dark halo so type stays readable over the sun */}
        <div
          aria-hidden="true"
          className="absolute -inset-x-16 -inset-y-10 -z-10 rounded-[50%] bg-[radial-gradient(closest-side,rgba(23,13,4,0.55),transparent)]"
        />
        <motion.p
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="font-slab text-xl tracking-[0.35em] text-gold-bright md:text-2xl"
        >
          WANTED — RIDERS OF EVERY NATION
        </motion.p>

        <motion.h1
          variants={titleContainer}
          initial="hidden"
          animate="show"
          className="title-spin title-poster mt-4 cursor-default select-none font-western text-[clamp(3rem,10.5vw,8.5rem)] leading-[0.95] text-parchment-light"
        >
          <TitleWord word="STEEL" /> <TitleWord word="BALL" />{" "}
          <TitleWord word="RUN" />
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.9 }}
          className="mt-5 font-slab text-xl tracking-[0.18em] text-parchment [text-shadow:0_2px_10px_rgba(20,10,4,0.9),0_0_28px_rgba(20,10,4,0.7)] md:text-2xl"
        >
          SAN DIEGO ✦ NEW YORK — FIRST PRIZE{" "}
          <span className="text-gold-bright">$50,000,000</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.9 }}
          className="mt-4 max-w-xl text-base leading-relaxed text-parchment/90 [text-shadow:0_1px_8px_rgba(20,10,4,0.95),0_0_22px_rgba(20,10,4,0.8)]"
        >
          September 25, 1890. Six thousand kilometers of desert, river and
          rock. The greatest race in human history is about to begin — and the
          shortest route is a detour.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.7 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a href="#race" className="btn-western btn-primary">
            SADDLE UP
          </a>
          <a href="#contenders" className="btn-western btn-ghost">
            MEET THE CONTENDERS
          </a>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#race"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
        className="absolute bottom-16 left-1/2 z-20 -translate-x-1/2"
        aria-label="Scroll down to the race"
      >
        <span className="scroll-cue flex flex-col items-center gap-1 text-parchment/80">
          <svg
            viewBox="0 0 24 24"
            className="h-7 w-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 6l7 6 7-6" />
            <path d="M5 13l7 6 7-6" />
          </svg>
          <span className="font-slab text-sm tracking-[0.3em]">RIDE ON</span>
        </span>
      </motion.a>

      <TornDivider className="absolute inset-x-0 bottom-0 z-30" />
    </section>
  );
}
