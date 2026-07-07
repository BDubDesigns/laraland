"use client";

import { useEffect, useRef, useState } from "react";
import { GameHeader } from "@/components/ui/GameHeader";
import { Confetti } from "@/components/ui/Confetti";
import { useSwipe } from "@/lib/useSwipe";
import { sounds } from "@/lib/sounds";

type Shape = { id: string; emoji: string; color: string; label: string };

const SHAPES: Shape[] = [
  { id: "circle", emoji: "🔵", color: "#3b82f6", label: "blue circle" },
  { id: "star", emoji: "⭐", color: "#f59e0b", label: "yellow star" },
  { id: "heart", emoji: "💜", color: "#a855f7", label: "purple heart" },
  { id: "leaf", emoji: "🍀", color: "#16a34a", label: "green clover" },
];

type Piece = { shapeId: string; x: number; y: number };

// Deterministic slot center positions (percent of play area) so SSR and
// client render identically and drag math stays consistent.
const SLOT_POS: Record<string, { x: number; y: number }> = {
  circle: { x: 30, y: 68 },
  star: { x: 70, y: 68 },
  heart: { x: 30, y: 82 },
  leaf: { x: 70, y: 82 },
};

// Initial scatter (deterministic to avoid hydration mismatch).
const INITIAL_PIECES: Piece[] = [
  { shapeId: "circle", x: 22, y: 32 },
  { shapeId: "star", x: 82, y: 33 },
  { shapeId: "heart", x: 21, y: 54 },
  { shapeId: "leaf", x: 81, y: 52 },
];

export default function SortGame() {
  const [pieces, setPieces] = useState<Piece[]>(INITIAL_PIECES);
  const [placed, setPlaced] = useState<Record<string, boolean>>({});
  const [celebrate, setCelebrate] = useState(false);
  const [score, setScore] = useState(0);
  const areaRef = useRef<HTMLDivElement>(null);
  const dragging = useRef<string | null>(null);

  // Scatter with a little randomness only after mount (no SSR mismatch).
  /* eslint-disable react-hooks/set-state-in-effect -- intentional post-hydration jitter */
  useEffect(() => {
    setPieces(
      INITIAL_PIECES.map((p) => ({
        ...p,
        x: p.x + (Math.random() * 6 - 3),
        y: p.y + (Math.random() * 6 - 3),
      })),
    );
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const slotPos = (id: string) => SLOT_POS[id];

  const swipe = useSwipe({
    onDragStart: (p) => {
      const rect = areaRef.current!.getBoundingClientRect();
      const lx = p.x - rect.left;
      const ly = p.y - rect.top;
      const hit = pieces.find(
        (pc) =>
          !placed[pc.shapeId] &&
          Math.hypot(rect.width * (pc.x / 100) - lx, rect.height * (pc.y / 100) - ly) <
            50,
      );
      dragging.current = hit?.shapeId ?? null;
    },
    onDragMove: (p) => {
      if (!dragging.current) return;
      const rect = areaRef.current!.getBoundingClientRect();
      const x = ((p.x - rect.left) / rect.width) * 100;
      const y = ((p.y - rect.top) / rect.height) * 100;
      setPieces((prev) =>
        prev.map((pc) => (pc.shapeId === dragging.current ? { ...pc, x, y } : pc)),
      );
    },
    onDragEnd: (p) => {
      const id = dragging.current;
      dragging.current = null;
      if (!id) return;
      const rect = areaRef.current!.getBoundingClientRect();
      const target = slotPos(id);
      const lx = ((p.x - rect.left) / rect.width) * 100;
      const ly = ((p.y - rect.top) / rect.height) * 100;
      if (Math.hypot(target.x - lx, target.y - ly) < 14) {
        setPlaced((pl) => ({ ...pl, [id]: true }));
        setPieces((prev) => prev.filter((pc) => pc.shapeId !== id));
        setScore((s) => {
          const ns = s + 1;
          if (ns >= SHAPES.length) {
            setCelebrate(true);
            sounds.win();
            setTimeout(() => setCelebrate(false), 1500);
          }
          return ns;
        });
        sounds.match();
      } else {
        sounds.miss();
      }
    },
  });

  const done = SHAPES.every((s) => placed[s.id]);

  return (
    <main className="flex min-h-screen flex-col">
      <GameHeader title="Sort!" />
      <div className="flex items-center justify-center gap-2 py-2 text-2xl font-extrabold text-slate-700">
        <span>🏆</span>
        <span>
          {score}/{SHAPES.length}
        </span>
      </div>

      <div
        ref={areaRef}
        {...swipe}
        className="relative flex-1 overflow-hidden"
      >
        {/* target slots */}
        {SHAPES.map((s) => (
          <div
            key={s.id}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            style={{
              left: `${SLOT_POS[s.id].x}%`,
              top: `${SLOT_POS[s.id].y}%`,
            }}
          >
            {/* glowing ring behind the ghost shape */}
            <span
              aria-hidden
              className="absolute rounded-full"
              style={{
                width: 96,
                height: 96,
                background: `radial-gradient(circle, ${s.color}cc 0%, ${s.color}66 45%, transparent 72%)`,
                filter: "blur(6px)",
                opacity: placed[s.id] ? 0.15 : 0.9,
                animation: placed[s.id] ? "none" : "ll-glow 1.8s ease-in-out infinite",
              }}
            />
            <span
              className="relative text-6xl"
              style={{
                filter: placed[s.id] ? "none" : "grayscale(1)",
                opacity: placed[s.id] ? 1 : 0.35,
              }}
              aria-hidden={!placed[s.id]}
            >
              {s.emoji}
            </span>
          </div>
        ))}

        {/* draggable pieces */}
        {pieces.map((pc) => {
          const s = SHAPES.find((sh) => sh.id === pc.shapeId)!;
          return (
            <span
              key={pc.shapeId}
              className="ll-tap absolute -translate-x-1/2 -translate-y-1/2 text-6xl"
              style={{ left: `${pc.x}%`, top: `${pc.y}%` }}
            >
              {s.emoji}
            </span>
          );
        })}

        {done && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="rounded-3xl bg-white/90 px-8 py-6 text-center text-3xl font-extrabold text-slate-700 shadow-xl">
              Yay! 🎉
              <div className="mt-1 text-lg font-semibold text-slate-500">
                You sorted them all!
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="pb-6 text-center text-base font-semibold text-slate-500">
        Drag each friend to its matching outline! 👆
      </p>
      <Confetti show={celebrate} />
    </main>
  );
}
