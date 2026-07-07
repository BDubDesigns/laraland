"use client";

import { useState } from "react";
import { setMuted } from "@/lib/sounds";

export function SoundToggle() {
  const [muted, setLocal] = useState(false);

  return (
    <button
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      className="ll-tap flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-2xl shadow-md active:scale-95"
      onClick={() => {
        const next = !muted;
        setMuted(next);
        setLocal(next);
      }}
    >
      {muted ? "🔇" : "🔊"}
    </button>
  );
}
