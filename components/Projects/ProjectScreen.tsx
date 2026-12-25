"use client";
import type { CSSProperties } from "react";
import Image from "next/image";
import Magnetic from "@/components/ui/Magnetic";
import ProjectThumbs from "./ProjectThumbs";
import type { Project } from "@/lib/projects";
import { PROJECT_CTA } from "@/lib/projects";

type ProjectScreenProps = {
  project: Project;
  /** Numéro affiché dans le tag "PROJET 01" etc. */
  number: string;
  /** Valeur --y calculée par useProjectsProgress (0 → 1) */
  y: number;
  /** Direction (-1 ou 1) selon la parité de l'index */
  dir: -1 | 1;
};

/**
 * Un écran projet dans la pile. Reproduit exactement le rendu de
 * l'ancien HTML : fond coloré, watermark, logo, titre, tags, desc,
 * CTA, diaporama à droite.
 */
export default function ProjectScreen({
  project,
  number,
  y,
  dir,
}: ProjectScreenProps) {
  const style = {
    "--pj-bg": project.bg,
    "--pj-fg": project.fg,
    "--y": `${(y * dir * 100).toFixed(2)}%`,
  } as CSSProperties;

  return (
    <article className="proj pj" style={style}>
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
