"use client";
import { useEffect, useState } from "react";

/**
 * Intro logo animée au chargement :
 * - Logo "tsito" découpé en 5 lettres qui montent une par une
 * - L'intro glisse vers le haut après 1,7 s
 * - Se retire du DOM après 2,5 s
 *
 * Se désactive si `prefers-reduced-motion: reduce` est actif.
 */
export default function Intro() {
  const [show, setShow] = useState(true);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReduced(true);
      setShow(false);
      return;
    }

    // Retire du DOM après 2,5 s
    const t = setTimeout(() => setShow(false), 2500);
    return () => clearTimeout(t);
  }, []);

  if (!show || reduced) return null;

  const letters = [
    { c: "t", delay: 0 },
    { c: "s", delay: 0.08 },
    { c: "ı", delay: 0.16, dot: true },
    { c: "t", delay: 0.24 },
    { c: "o", delay: 0.32 },
  ];

  return (
    <div className="intro" aria-hidden="true">
      <style>{`
        .intro{
          position:fixed;inset:0;z-index:100;
          display:grid;place-items:center;
          background:var(--paper);
          animation:introOut .7s 1.7s cubic-bezier(.76,0,.24,1) forwards;
        }
        .intro .logo{font-size:clamp(72px,20vw,180px);position:relative}
        .intro .l{display:inline-block;animation:introUp .6s cubic-bezier(.2,.8,.2,1) both}
        .intro .l.i{position:relative}
        .intro .l.i b{
          position:absolute;top:.03em;left:50%;
          width:.2em;height:.2em;border-radius:50%;
          background:var(--red);transform:translateX(-50%);
        }
        @keyframes introUp{
          from{opacity:0;translate:0 .5em}
          to{opacity:1;translate:0 0}
        }
        @keyframes introOut{
          to{translate:0 -100%;visibility:hidden}
        }
        @media (prefers-reduced-motion: reduce){
          .intro{display:none}
        }
      `}</style>
      <span className="logo">
        {letters.map((l, i) => (
          <span
            key={i}
            className={`l${l.dot ? " i" : ""}`}
            style={{ animationDelay: `${l.delay}s` }}
          >
            {l.c}
            {l.dot && <b></b>}
          </span>
        ))}
      </span>
    </div>
  );
}
