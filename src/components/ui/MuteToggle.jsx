import { useAudio } from "../../audio/AudioProvider.jsx";

function SpeakerIcon({ muted }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5Z" fill="currentColor" stroke="none" />
      {muted ? (
        <>
          <line x1="15" y1="9" x2="21" y2="15" />
          <line x1="21" y1="9" x2="15" y2="15" />
        </>
      ) : (
        <>
          <path d="M15.5 8.5a5 5 0 0 1 0 7" />
          <path d="M18.5 6a9 9 0 0 1 0 12" />
        </>
      )}
    </svg>
  );
}

export default function MuteToggle() {
  const { muted, toggle } = useAudio();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={!muted}
      aria-label={muted ? "Unmute ambient sound" : "Mute ambient sound"}
      className="fixed right-4 top-4 z-[80] flex min-h-11 items-center gap-2 border-2 border-gold bg-sepia-900/90 px-4 py-2 font-slab text-lg tracking-widest text-gold-bright shadow-[4px_4px_0_rgba(0,0,0,.6)] transition-transform hover:scale-105 active:scale-95"
    >
      <SpeakerIcon muted={muted} />
      <span>{muted ? "SOUND OFF" : "SOUND ON"}</span>
    </button>
  );
}
