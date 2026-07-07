"use client";

const COLORS = ["#ff9ec4", "#ffe27a", "#aee7ff", "#b6f0a6", "#c8a8ff"];

/** Lightweight CSS confetti burst, shown while `show` is true. */
export function Confetti({ show }: { show: boolean }) {
  if (!show) return null;

  const pieces = Array.from({ length: 28 }, (_, i) => {
    const r = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    return {
      id: i,
      left: r * 100,
      color: COLORS[i % COLORS.length],
      delay: (i % 10) / 30,
      rot: (i * 47) % 360,
    };
  });

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="absolute top-[-10%] block h-3 w-3 rounded-sm"
          style={{
            left: `${p.left}%`,
            background: p.color,
            transform: `rotate(${p.rot}deg)`,
            animation: `ll-fall ${0.9 + p.delay}s ${p.delay}s linear forwards`,
          }}
        />
      ))}
      <style>{`
        @keyframes ll-fall {
          to { transform: translateY(120vh) rotate(360deg); opacity: 0.2; }
        }
      `}</style>
    </div>
  );
}
