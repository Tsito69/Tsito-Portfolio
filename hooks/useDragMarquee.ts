"use client";
import { useEffect, useRef } from "react";

/**
 * Rend un conteneur `.track` (avec 2 `<ul>` identiques) défilable :
 * - Animation CSS infinie (`animation: marq ...`) au repos
 * - Drag au pointeur (souris/tactile) qui met en pause et déplace
 * - Élan au relâchement (décélération)
 *
 * @param reverse Si true, l'animation CSS va à l'envers (utile pour b2)
 */
export function useDragMarquee<T extends HTMLElement>(reverse = false) {
  const bandRef = useRef<T>(null);

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;
    const track = band.querySelector<HTMLElement>(".track");
    if (!track) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const sens = reverse ? 1 : -1;

    // Récupère l'animation CSS en cours (marq)
    const getAnim = (): Animation | null => {
      if (typeof track.getAnimations !== "function") return null;
      return track.getAnimations()[0] ?? null;
    };

    let anim: Animation | null = null;
    let active = false;
    let x = 0;
    let t = 0;
    let v = 0;
    let raf = 0;

    const move = (px: number) => {
      if (!anim) return;
      const timing = anim.effect?.getTiming();
      const dur =
        typeof timing?.duration === "number" ? timing.duration : 30000;
      const half = track.scrollWidth / 2;
      if (!half) return;
      const current =
        typeof anim.currentTime === "number" ? anim.currentTime : 0;
      const next = current + ((sens * px) / half) * dur;
      anim.currentTime = (((next % dur) + dur) % dur) + dur * 100;
    };

    const inertia = (start: number) => {
      const now = performance.now();
      const dt = Math.min(now - start, 40);
      move(v * dt);
      v *= Math.pow(0.95, dt / 16);
      if (Math.abs(v) > 0.06) {
        raf = requestAnimationFrame(() => inertia(now));
      } else if (anim) {
        anim.play();
      }
    };

    const onDown = (e: PointerEvent) => {
      anim = getAnim();
      if (!anim || e.button !== 0) return;
      cancelAnimationFrame(raf);
      anim.pause();
      active = true;
      x = e.clientX;
      t = e.timeStamp;
      v = 0;
      try {
        band.setPointerCapture(e.pointerId);
      } catch {}
    };

    const onMove = (e: PointerEvent) => {
      if (!active) return;
      const dx = e.clientX - x;
      move(dx);
      v = dx / Math.max(e.timeStamp - t, 1);
      x = e.clientX;
      t = e.timeStamp;
    };

    const onUp = (e: PointerEvent) => {
      if (!active) return;
      active = false;
      if (e.timeStamp - t > 80) v = 0;
      v = Math.max(-4, Math.min(4, v));
      const start = performance.now();
      raf = requestAnimationFrame(() => inertia(start));
    };

    band.addEventListener("pointerdown", onDown);
    band.addEventListener("pointermove", onMove);
    band.addEventListener("pointerup", onUp);
    band.addEventListener("pointercancel", onUp);

    return () => {
      band.removeEventListener("pointerdown", onDown);
      band.removeEventListener("pointermove", onMove);
      band.removeEventListener("pointerup", onUp);
      band.removeEventListener("pointercancel", onUp);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reverse]);

  return bandRef;
}
