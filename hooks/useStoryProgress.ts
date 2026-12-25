"use client";
import { useEffect, useState, type RefObject } from "react";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const seg = (p: number, s: number, e: number) => clamp((p - s) / (e - s));
const ease = (t: number) => t * t * (3 - 2 * t);

export type StoryVars = {
  s: number;
  a: number;
  b: number;
  d: number;
  ho: number;
  bo: number;
  co: number;
  io: number;
  k: number;
  P: number;
};

const INITIAL: StoryVars = {
  s: 0,
  a: 0,
  b: 0,
  d: 0,
  ho: 1,
  bo: 0,
  co: 0,
  io: 0,
  k: 0,
  P: 0,
};

export function useStoryProgress(
  ref: RefObject<HTMLElement | null>,
): StoryVars {
  const [v, setV] = useState<StoryVars>(INITIAL);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const r = el.getBoundingClientRect();
      const P = clamp(-r.top / (r.height - vh));

      const a = ease(seg(P, 0, 0.2));
      const b = ease(seg(P, 0.2, 0.4));
      const d = ease(seg(P, 0.65, 0.9));

      const ho = 1 - clamp(a * 2);
      const bo = clamp((a - 0.6) / 0.4) * (1 - clamp(d / 0.35));
      const co = clamp((d - 0.55) / 0.45);
      const io = clamp((d - 0.2) / 0.6);
      const k = clamp(d / 0.6);
      const s = ease(seg(P, 0, 0.3)) * (1 - d);

      setV({ s, a, b, d, ho, bo, co, io, k, P });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);

  return v;
}
