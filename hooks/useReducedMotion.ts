"use client";
import { useEffect, useState } from "react";

/**
 * Renvoie `true` si l'utilisateur a activé "Réduire les animations"
 * dans son OS. Utile pour désactiver les animations coûteuses.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
