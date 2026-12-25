"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Magnetic from "@/components/ui/Magnetic";
import ProjectThumbs from "./ProjectThumbs";
import type { Project } from "@/lib/projects";

type ProjectScreenProps = {
  project: Project;
  number: string;
  y: number;
  dir: -1 | 1;
};

export default function ProjectScreen({
  project,
  number,
  y,
  dir,
}: ProjectScreenProps) {
  const pjRef = useRef<HTMLElement>(null);

  // Reveal local : chaque projet observe ses propres enfants quand il est visible
  useEffect(() => {
    const el = pjRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return;

    const targets = Array.from(
      el.querySelectorAll<HTMLElement>(
        ".pj-tag, .pj-head, h3, .pj-desc, .pj-tags, .cta-row, .pj-r > *",
      ),
    );

    targets.forEach((t, i) => {
      t.style.setProperty("--rd", `${i * 0.12}s`);
      t.classList.add("rv");
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            targets.forEach((t) => t.classList.add("in"));
            io.disconnect();
          }
        });
      },
      { threshold: 0.05 },
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  const style = {
    "--pj-bg": project.bg,
    "--pj-fg": project.fg,
    "--y": `${(y * dir * 100).toFixed(2)}%`,
  } as CSSProperties;

  return (
    <article ref={pjRef} className="proj pj" style={style}>
      <span className="wm" aria-hidden="true">
        {project.title}
      </span>
      <div className="pj-l">
        <span className="tag tilt pj-tag">PROJET {number}</span>
        <div className="pj-head">
          <div className="pj-logo" aria-hidden="true">
            <span
              style={{ fontWeight: 800, fontSize: "1.2em", color: project.fg }}
            >
              {project.title.charAt(0)}
            </span>
          </div>
          <p className="pj-type">{project.type}</p>
        </div>
        <h3>{project.title}</h3>
        <ul className="pj-tags">
          {project.tags.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <p className="pj-desc">{project.desc}</p>
        {project.url && (
          <div className="cta-row">
            <Magnetic
              as="a"
              className="circle-btn"
              href={project.url}
              target="_blank"
              rel="noopener"
              aria-label={`Voir le projet ${project.title}`}
              strength={0.16}
              cap={6}
            >
              <svg
                className="arr"
                width="26"
                height="14"
                viewBox="0 0 26 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              >
                <path d="M0 7h24M18 1l6 6-6 6" />
              </svg>
            </Magnetic>
            <Magnetic
              as="a"
              className="pill-btn"
              href={project.url}
              target="_blank"
              rel="noopener"
              strength={0.16}
              cap={6}
            >
              Voir le projet
            </Magnetic>
          </div>
        )}
      </div>
      <div className="pj-r">
        <ProjectThumbs thumbs={project.screens} />
      </div>
    </article>
  );
}
