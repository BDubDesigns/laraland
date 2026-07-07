"use client";

import { useCallback, useRef } from "react";

type Handlers = {
  onDragStart?: (p: { x: number; y: number }) => void;
  onDragMove?: (p: { x: number; y: number; dx: number; dy: number }) => void;
  onDragEnd?: (p: { x: number; y: number; dx: number; dy: number }) => void;
  onTap?: (p: { x: number; y: number }) => void;
};

const TAP_SLOP = 12;

/**
 * Pointer-based drag/tap hook. Works for finger (touch) and mouse alike.
 * Returns props to spread on the target element. Prevents the browser from
 * scrolling/zooming so swipes are captured as game input.
 */
export function useSwipe(handlers: Handlers) {
  const start = useRef<{ x: number; y: number; t: number } | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      (e.target as Element).setPointerCapture?.(e.pointerId);
      start.current = { x: e.clientX, y: e.clientY, t: Date.now() };
      last.current = { x: e.clientX, y: e.clientY };
      handlers.onDragStart?.({ x: e.clientX, y: e.clientY });
    },
    [handlers],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!start.current || !last.current) return;
      const dx = e.clientX - start.current.x;
      const dy = e.clientY - start.current.y;
      last.current = { x: e.clientX, y: e.clientY };
      handlers.onDragMove?.({ x: e.clientX, y: e.clientY, dx, dy });
    },
    [handlers],
  );

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (!start.current) return;
      const dx = e.clientX - start.current.x;
      const dy = e.clientY - start.current.y;
      const moved = Math.hypot(dx, dy);
      if (moved < TAP_SLOP && Date.now() - start.current.t < 400) {
        handlers.onTap?.({ x: e.clientX, y: e.clientY });
      } else {
        handlers.onDragEnd?.({ x: e.clientX, y: e.clientY, dx, dy });
      }
      start.current = null;
      last.current = null;
    },
    [handlers],
  );

  return {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
    style: { touchAction: "none" as const },
  };
}
