"use client";

import { useEffect, useRef, useState } from "react";
import { GameHeader } from "@/components/ui/GameHeader";
import { Confetti } from "@/components/ui/Confetti";
import { sounds } from "@/lib/sounds";

type Balloon = { id: number; x: number; y: number; color: string; speed: number };

const BALLOON_COLORS = ["#ff9ec4", "#ffe27a", "#aee7ff", "#b6f0a6", "#c8a8ff"];

export default function PopGame() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [score, setScore] = useState(0);
  const [celebrate, setCelebrate] = useState(false);
  const idRef = useRef(0);

  useEffect(() => {
    const t = setInterval(() => {
      setBalloons((prev) => [
        ...prev,
        {
          id: idRef.current++,
          x: 6 + Math.random() * 84,
          y: 110,
          color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
          speed: 0.4 + Math.random() * 0.6,
        },
      ]);
    }, 650);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    let raf = 0;
    const step = () => {
      setBalloons((prev) =>
        prev
          .map((b) => ({ ...b, y: b.y - b.speed }))
          .filter((b) => b.y > -15),
      );
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const pop = (id: number, x: number, y: number) => {
    setBalloons((prev) => prev.filter((b) => b.id !== id));
    setScore((s) => {
      const ns = s + 1;
      if (ns > 0 && ns % 10 === 0) {
        setCelebrate(true);
        sounds.win();
        setTimeout(() => setCelebrate(false), 1200);
      }
      return ns;
    });
    sounds.pop();
    // tiny pop sparkle
    const el = document.createElement("div");
    el.textContent = "💥";
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;font-size:2rem;transform:translate(-50%,-50%);pointer-events:none;z-index:60;animation:ll-pop 0.4s ease-out forwards;`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 400);
  };

  return (
    <main className="flex min-h-screen flex-col">
      <GameHeader title="Pop!" />
      <div className="flex items-center justify-center gap-2 py-2 text-2xl font-extrabold text-slate-700">
        <span>🏆</span>
        <span>{score}</span>
      </div>

      <div className="relative flex-1 overflow-hidden" style={{ touchAction: "none" }}>
        {balloons.map((b) => (
          <button
            key={b.id}
            className="ll-tap absolute flex h-16 w-12 items-center justify-center rounded-[50%] rounded-b-[45%] shadow-lg active:scale-90"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              background: `radial-gradient(circle at 35% 30%, #fff8, ${b.color})`,
            }}
            onPointerDown={(e) => {
              e.preventDefault();
              pop(b.id, e.clientX, e.clientY);
            }}
            aria-label="pop balloon"
          >
            <span className="absolute -bottom-2 text-lg leading-none">🪢</span>
          </button>
        ))}
        <style>{`
          @keyframes ll-pop { from { opacity:1; transform:translate(-50%,-50%) scale(0.6);} to {opacity:0; transform:translate(-50%,-50%) scale(1.6);} }
        `}</style>
      </div>

      <p className="pb-6 text-center text-base font-semibold text-slate-500">
        Poke the balloons to pop them! 🎈
      </p>
      <Confetti show={celebrate} />
    </main>
  );
}
