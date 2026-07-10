import { useEffect, useRef } from "react";

/** Saloon-card dialog with the details of a race stage. */
export default function StageModal({ stage, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!stage) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage, onClose]);

  if (!stage) return null;

  return (
    <div
      className="fixed inset-0 z-[82] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stage-modal-title"
    >
      <div
        className="modal-scrim absolute inset-0 bg-ink/70"
        onClick={onClose}
      />
      <div className="saloon-card relative w-full max-w-md border-4 border-double border-sepia-800 bg-parchment-light text-sepia-900 shadow-[10px_10px_0_rgba(0,0,0,.5)]">
        {/* saloon-sign header */}
        <div className="flex items-center justify-between border-b-4 border-double border-sepia-800 bg-sepia-800 px-5 py-3">
          <p className="font-slab text-lg tracking-[0.3em] text-gold-bright">
            {stage.tag}
          </p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close stage details"
            className="flex h-9 w-9 items-center justify-center border-2 border-gold text-gold-bright transition-transform hover:scale-110 active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
        </div>

        <div className="px-6 pb-7 pt-5">
          <h3
            id="stage-modal-title"
            className="font-western text-3xl leading-tight"
          >
            {stage.name}
          </h3>
          <p className="mt-3 leading-relaxed text-sepia-800">{stage.blurb}</p>

          <ul className="mt-5 space-y-2 border-t-2 border-dashed border-sepia-700/50 pt-4">
            {stage.facts.map((f) => (
              <li key={f} className="flex gap-3 text-sm text-sepia-800">
                <svg
                  viewBox="0 0 24 24"
                  className="mt-0.5 h-4 w-4 shrink-0"
                  fill="none"
                  stroke="var(--color-sepia-700)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M5 6l7 6 7-6" transform="translate(0,3)" />
                </svg>
                {f}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onClose}
            className="btn-western btn-primary mt-6 w-full"
          >
            BACK TO THE TRAIL
          </button>
        </div>
      </div>
    </div>
  );
}
