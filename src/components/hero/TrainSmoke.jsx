import { motion } from "framer-motion";

/** Smoke drifting from the distant locomotive; fades in after the tumbleweed. */
export default function TrainSmoke() {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.4, duration: 2.5, ease: "easeOut" }}
      className="pointer-events-none absolute bottom-[13vh] right-[13%] z-10 h-40 w-40"
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="smoke-puff"
          style={{ animationDelay: `${i * 1.1}s` }}
        />
      ))}
    </motion.div>
  );
}
