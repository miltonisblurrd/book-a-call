"use client";

import { useEffect } from "react";

let audioContext: AudioContext | null = null;
let clickBuffer: AudioBuffer | null = null;

function getClickBuffer(ctx: AudioContext) {
  if (clickBuffer) return clickBuffer;
  const length = Math.floor(ctx.sampleRate * 0.012);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    const t = i / ctx.sampleRate;
    const snap = i < 3 ? (i === 0 ? 1 : -0.65) : 0;
    const noise = (Math.random() * 2 - 1) * Math.exp(-t * 220);
    data[i] = snap * 0.9 + noise * 0.55;
  }
  clickBuffer = buffer;
  return buffer;
}

function playClick() {
  const AudioContextClass =
    window.AudioContext ||
    (window as Window & { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return;

  const ctx = audioContext ?? new AudioContextClass();
  audioContext = ctx;
  if (ctx.state === "suspended") void ctx.resume();

  const buffer = getClickBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "highpass";
  filter.frequency.value = 900;
  filter.Q.value = 0.4;

  const playBurst = (when: number, volume: number) => {
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, when);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    source.start(when);
  };

  const now = ctx.currentTime;
  playBurst(now, 1.6);
  playBurst(now + 0.014, 0.7);
}

export default function ClickSound() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const control = target.closest("a, button, [role='button'], input[type='submit']");
      if (!control) return;
      if (control instanceof HTMLButtonElement && control.disabled) return;
      playClick();
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
