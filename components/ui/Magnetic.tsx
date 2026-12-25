"use client";
import {
  useEffect,
  useRef,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type MagneticProps = {
  children: ReactNode;
  /** Balise utilisée (a, button, div...) */
  as?: ElementType;
  /** Force de l'attraction (0 = aucune, 0.3 = fort) */
  strength?: number;
  /** Déplacement max en pixels */
  cap?: number;
  className?: string;
} & Omit<HTMLAttributes<HTMLElement>, "children">;

/**
 * Bouton "magnétique" : quand la souris s'approche, l'élément
 * est légèrement attiré vers le curseur. Se désactive sur les
 * appareils sans hover (mobile/tablette) et si l'utilisateur
 * préfère réduire les animations.
 */
export default function Magnetic({
  children,
  as: Tag = "span",
  strength = 0.24,
  cap = 12,
  className = "",
  ...rest
}: MagneticProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) return;
    if (!window.matchMedia("(hover: hover)").matches) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let mouse: { x: number; y: number } | null = null;

    const loop = () => {
      raf = 0;
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;

      const idle = Math.abs(tx - x) < 0.05 && Math.abs(ty - y) < 0.05;
      if (idle) {
        el.style.transform = "";
        return;
      }
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };

      const r = el.getBoundingClientRect();
      if (!r.width) return;

      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = mouse.x - cx;
      const dy = mouse.y - cy;

      const inRange =
        Math.abs(dx) <= r.width / 2 + 30 && Math.abs(dy) <= r.height / 2 + 30;

      if (inRange) {
        tx = Math.max(-cap, Math.min(cap, dx * strength));
        ty = Math.max(-cap, Math.min(cap, dy * strength));
      } else {
        tx = 0;
        ty = 0;
      }
      kick();
    };

    const onLeave = () => {
      mouse = null;
      tx = 0;
      ty = 0;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    window.addEventListener("scroll", kick, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
      window.removeEventListener("scroll", kick);
      if (raf) cancelAnimationFrame(raf);
      el.style.transform = "";
    };
  }, [reduced, strength, cap]);

  return (
    <Tag ref={ref} className={`magnet ${className}`.trim()} {...rest}>
      {children}
    </Tag>
  );
}
