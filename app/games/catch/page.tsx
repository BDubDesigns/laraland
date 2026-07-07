"use client";

import { useEffect, useRef, useState } from "react";
import { GameHeader } from "@/components/ui/GameHeader";
import { Confetti } from "@/components/ui/Confetti";
import { sounds } from "@/lib/sounds";

type Falling = { id: number; x: number; y: number; emoji: string; speed: number };

const FRIENDS = ["🐱", "🐶", "🐰", "🐻", "🐸", "🐥", "⭐", "🌟"];
const BASKET_W = 90;

export default function CatchGame() {
  const [items, setItems] = useState<Falling[]>([]);
  const [score, setScore] = useState(0);
  const [basketX, setBasketX] = useState(50); // percent
  const [celebrate, setCelebrate] = useState(false);
  const areaRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  // spawn
  useEffect(() => {
    const t = setInterval(() => {
      setItems((prev) => [
        ...prev,
        {
          id: idRef.current++,
          x: 8 + Math.random() * 84,
          y: -10,
          emoji: FRIENDS[Math.floor(Math.random() * FRIENDS.length)],
          speed: 0.5 + Math.random() * 0.7,
        },
      ]);
    }, 850);
    return () => clearInterval(t);
  }, []);

  // fall loop
  useEffect(() => {
    let raf = 0;
    const step = () => {
      setItems((prev) =>
        prev
          .map((it) => ({ ...it, y: it.y + it.speed }))
          .filter((it) => {
            const caught =
              it.y > 82 &&
              it.y < 96 &&
              Math.abs(it.x - basketX) < BASKET_W / (100 / window.innerWidth) * 2;
            if (caught) {
              setScore((s) => {
                const ns = s + 1;
                if (ns > 0 && ns % 10 === 0) {
                  setCelebrate(true);
                  sounds.win();
                  setTimeout(() => setCelebrate(false), 1200);
                }
                return ns;
              });
              sounds.catch();
              return false;
            }
            if (it.y > 105) {
              sounds.miss();
              return false;
            }
            return true;
          }),
      );
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [basketX]);

  // move basket with finger / mouse anywhere on the play area
  const moveBasket = (clientX: number) => {
    const el = areaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setBasketX(Math.max(8, Math.min(92, pct)));
  };

  return (
    <main className="flex min-h-screen flex-col">
      <GameHeader title="Catch!" />
      <div className="flex items-center justify-center gap-2 py-2 text-2xl font-extrabold text-slate-700">
        <span>🏆</span>
        <span>{score}</span>
      </div>

      <div
        ref={areaRef}
        className="relative flex-1 overflow-hidden"
        style={{ touchAction: "none" }}
        onPointerDown={(e) => moveBasket(e.clientX)}
        onPointerMove={(e) => {
          if (e.buttons || e.pointerType === "touch") moveBasket(e.clientX);
        }}
      >
        {items.map((it) => (
          <span
            key={it.id}
            className="absolute text-5xl"
            style={{ left: `${it.x}%`, top: `${it.y}%` }}
          >
            {it.emoji}
          </span>
        ))}

        <div
          className="absolute bottom-[2%] text-6xl"
          style={{ left: `calc(${basketX}% - ${BASKET_W / 2}px)` }}
        >
          🧺
        </div>
      </div>

      <p className="pb-6 text-center text-base font-semibold text-slate-500">
        Swipe left & right to catch the friends! 👆
      </p>
      <Confetti show={celebrate} />
    </main>
  );
}
