import { useEffect } from "react";

const SEQ = ["o", "r", "a"];

/** Fires the callback when the user types O-R-A anywhere on the page. */
export default function useOraCombo(onTrigger) {
  useEffect(() => {
    let idx = 0;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target;
      if (
        t &&
        (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)
      ) {
        return;
      }
      const k = e.key?.toLowerCase();
      if (k === SEQ[idx]) {
        idx += 1;
        if (idx === SEQ.length) {
          idx = 0;
          onTrigger();
        }
      } else {
        idx = k === SEQ[0] ? 1 : 0;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onTrigger]);
}
