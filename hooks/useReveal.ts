"use client";
import { useEffect, useRef } from "react";

/**
 * Ajoute la classe `.rv` aux éléments ciblés par un sélecteur CSS,
 * puis ajoute `.in` quand ils entrent dans le viewport.
 * Le délai (`--rd`) est calculé selon l'index dans le parent.
 */
export function useReveal(selector: string) {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!("IntersectionObserver" in window)) return;

    let io: IntersectionObserver | null = null;
    let timer: ReturnType<typeof setTimeout> | null = null;

    timer = setTimeout(() => {
      const els = Array.from(root.querySelectorAll<HTMLElement>(selector));
      console.log("[useReveal]", selector, "→", els.length, "éléments");

      els.forEach((el) => {
        const parent = el.parentElement;
        if (!parent) return;
        const i = Array.prototype.indexOf.call(parent.children, el);
        el.style.setProperty("--rd", `${i * 0.12}s`);
        el.classList.add("rv");
      });

      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.05 },
      );

      els.forEach((el) => io!.observe(el));
    }, 100);

    return () => {
      if (timer) clearTimeout(timer);
      if (io) io.disconnect();
    };
  }, [selector]);

  return rootRef;
}
