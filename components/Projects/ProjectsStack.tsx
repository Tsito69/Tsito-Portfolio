"use client";
import { useRef } from "react";
import { PROJECTS, PROJECT_CTA } from "@/lib/projects";
import { useProjectsProgress } from "@/hooks/useProjectsProgress";
import ProjectScreen from "./ProjectScreen";

/**
 * La pile de projets : 6 projets + 1 CTA final, tous sticky
 * et animés au scroll selon `--y`.
 */
export default function ProjectsStack() {
  const stackRef = useRef<HTMLElement>(null);
  const total = PROJECTS.length + 1; // +1 pour le CTA final
  const ys = useProjectsProgress(stackRef, total);

  return (
    <section className="stack" id="projects" ref={stackRef}>
      <div className="pin">
        <div className="sec-head stack-title" aria-hidden="true">
          <span className="tag tilt">DÉVELOPPEUR WEB</span>
          <h2>
            MES
            <br />
            PROJETS
          </h2>
        </div>

        {PROJECTS.map((project, i) => (
          <ProjectScreen
            key={project.slug}
            project={project}
            number={String(i + 1).padStart(2, "0")}
            y={ys[i]}
            dir={i % 2 === 0 ? -1 : 1}
          />
        ))}

        {/* CTA final "Nouveau projet" */}
        <article
          className="proj pj pj-cta"
          style={
            {
              "--pj-bg": PROJECT_CTA.bg,
              "--pj-fg": PROJECT_CTA.fg,
              "--y": `${(ys[PROJECTS.length] * (PROJECTS.length % 2 === 0 ? -1 : 1) * 100).toFixed(2)}%`,
            } as React.CSSProperties
          }
        >
          <span className="wm" aria-hidden="true">
            +
          </span>
          <div className="pj-l">
            <span className="tag tilt pj-tag">{PROJECT_CTA.type}</span>
            <h3>
              NOUVEAU
              <br />
              PROJET
            </h3>
            <p className="pj-desc">{PROJECT_CTA.desc}</p>
            <div className="cta-row">
              <a
                className="circle-btn magnet"
                href={PROJECT_CTA.ctaHref}
                aria-label="Me contacter"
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
              </a>
              <a className="pill-btn magnet" href={PROJECT_CTA.ctaHref}>
                {PROJECT_CTA.ctaLabel}
              </a>
            </div>
          </div>
          <div className="pj-r">
            <figure className="pj-card">
              <div className="pj-empty" aria-hidden="true">
                +
              </div>
              <figcaption>
                <strong>Votre projet</strong>
                <span>à venir</span>
              </figcaption>
            </figure>
          </div>
        </article>
      </div>
    </section>
  );
}
