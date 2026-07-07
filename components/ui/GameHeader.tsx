"use client";

import Link from "next/link";
import { SoundToggle } from "./SoundToggle";

export function GameHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-white/40 px-4 py-3 backdrop-blur">
      <Link
        href="/"
        className="ll-tap flex h-12 w-12 items-center justify-center rounded-full bg-white/70 text-2xl shadow-md active:scale-95"
        aria-label="Go home"
      >
        🏠
      </Link>
      <h1 className="text-2xl font-extrabold text-slate-700 drop-shadow-sm">
        {title}
      </h1>
      <SoundToggle />
    </header>
  );
}
