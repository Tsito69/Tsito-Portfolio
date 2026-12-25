"use client";
import { useEffect, useState, type RefObject } from "react";

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (t: number) => t * t * (3 - 2 * t);

/**
 * Retourne un tableau de "y" (0 → 1) pour chaque projet en fonction
 * de la progression de scroll de la section `.stack`.
 *
 * Chaque projet reçoit une valeur `--y` allant de -100% à 0% (ou 100% → 0%)
 * selon la parité de son index.
 */
export function useProjectsProgress(
  stackRef: RefObject<HTMLElement | null>,
  count: number,
): number[] {
  const [ys, setYs] = useState<number[]>(() => Array(count).fill(1));

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const sr = stack.getBoundingClientRect();
      const SP = clamp(-sr.top / (sr.height - vh));

      const next = Array.from({ length: count }, (_, i) => {
        const t = ease(clamp((SP / 0.94) * count - i));
        // Au début : 1 (projet caché). À la fin : 0 (projet visible).
        return 1 - t;
      });
      setYs(next);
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
  }, [stackRef, count]);

  return ys;
}
