"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

type Thumb = {
  title: string;
  desc: string;
  img: string;
};

type ProjectThumbsProps = {
  thumbs: Thumb[];
  /** Image active au repos (0 = première) */
  initialIndex?: number;
  /** Délai auto entre 2 changements (ms), 0 = pas d'auto */
  autoDelay?: number;
};

/**
 * Diaporama auto des écrans d'un projet.
 * Affiche une grande image + une figcaption, et une rangée de
 * vignettes cliquables en dessous.
 */
export default function ProjectThumbs({
  thumbs,
  initialIndex = 0,
  autoDelay = 3800,
}: ProjectThumbsProps) {
  const [index, setIndex] = useState(initialIndex);
  const [textKey, setTextKey] = useState(initialIndex);
  const [busy, setBusy] = useState(false);
  const liveRef = useRef(true);
  const lastTimeRef = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = thumbs[index];
  const caption = thumbs[textKey];

  // Détecte si le composant est visible (IntersectionObserver)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      liveRef.current = true;
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          liveRef.current = e.isIntersecting;
        });
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-rotation
  useEffect(() => {
    if (!autoDelay) return;
    const id = setInterval(() => {
      if (busy) return;
      if (!liveRef.current) return;
      const now = Date.now();
      if (now - lastTimeRef.current < autoDelay - 100) return;
      lastTimeRef.current = now;
      setIndex((i) => {
        const next = (i + 1) % thumbs.length;
        setTimeout(() => setTextKey(next), 320);
        return next;
      });
    }, 600);
    return () => clearInterval(id);
  }, [autoDelay, busy, thumbs.length]);
  
  
  useEffect(() => {
    lastTimeRef.current = Date.now();
  }, []);
  const goTo = (i: number) => {
    if (busy || i === index) return;
    lastTimeRef.current = Date.now();
    setBusy(true);
    setIndex(i);
    setTimeout(() => setTextKey(i), 320);
    setTimeout(() => setBusy(false), 950);
  };

  return (
    <div ref={containerRef}>
      <figure className="pj-card">
        <div className="pj-stage">
          <Image
            src={current.img}
            alt={`Capture « ${current.title} »`}
            fill
            sizes="(max-width: 960px) 100vw, 600px"
            className="pj-big"
            style={{ objectFit: "cover" }}
            priority={initialIndex === 0}
          />
        </div>
        <figcaption
          style={{
            opacity: textKey === index ? 1 : 0,
            transition: "opacity .25s",
          }}
        >
          <strong>{caption.title}</strong>
          <span>{caption.desc}</span>
        </figcaption>
      </figure>

      <div className="pj-thumbs" role="group" aria-label="Écrans du projet">
        {thumbs.map((t, i) => (
          <button
            key={i}
            type="button"
            aria-label={t.title}
            aria-pressed={i === index}
            className={i === index ? "on" : ""}
            onClick={() => goTo(i)}
          >
            <Image
              src={t.img}
              alt=""
              width={84}
              height={52}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              loading="lazy"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
