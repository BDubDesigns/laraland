"use client";

let ctx: AudioContext | null = null;
let muted = false;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

export function setMuted(value: boolean) {
  muted = value;
}

export function isMuted() {
  return muted;
}

type Tone = {
  freq: number;
  dur: number;
  type?: OscillatorType;
  delay?: number;
  gain?: number;
};

function playTones(tones: Tone[]) {
  if (muted) return;
  const ac = getCtx();
  if (!ac) return;
  const now = ac.currentTime;
  for (const t of tones) {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    const start = now + (t.delay ?? 0);
    const peak = t.gain ?? 0.18;
    osc.type = t.type ?? "sine";
    osc.frequency.setValueAtTime(t.freq, start);
    g.gain.setValueAtTime(0.0001, start);
    g.gain.exponentialRampToValueAtTime(peak, start + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, start + t.dur);
    osc.connect(g).connect(ac.destination);
    osc.start(start);
    osc.stop(start + t.dur + 0.02);
  }
}

export const sounds = {
  pop: () => playTones([{ freq: 520, dur: 0.12, type: "triangle", gain: 0.22 }]),
  catch: () =>
    playTones([
      { freq: 660, dur: 0.1, type: "sine" },
      { freq: 880, dur: 0.12, type: "sine", delay: 0.08 },
    ]),
  match: () =>
    playTones([
      { freq: 523, dur: 0.1 },
      { freq: 659, dur: 0.1, delay: 0.09 },
      { freq: 784, dur: 0.16, delay: 0.18 },
    ]),
  miss: () => playTones([{ freq: 200, dur: 0.18, type: "sawtooth", gain: 0.12 }]),
  win: () =>
    playTones([
      { freq: 523, dur: 0.12 },
      { freq: 659, dur: 0.12, delay: 0.12 },
      { freq: 784, dur: 0.12, delay: 0.24 },
      { freq: 1046, dur: 0.24, delay: 0.36 },
    ]),
};
