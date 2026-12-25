"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import { PROJECTS, PROJECT_CTA } from "@/lib/projects";
import { useProjectsProgress } from "@/hooks/useProjectsProgress";
import { useReveal } from "@/hooks/useReveal";
import Magnetic from "@/components/ui/Magnetic";
import ProjectScreen from "./ProjectScreen";

/**
 * Le CTA final (Nouveau projet) a son propre reveal, comme les projets.
 */
function ProjectCta({ y }: { y: number }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) return;

    const targets = Array.from(
      el.querySelectorAll<HTMLElement>(
        ".pj-tag, h3, .pj-desc, .cta-row, .pj-r > *",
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

  return (
    <article
      ref={ref}
      className="proj pj pj-cta"
      style={
        {
          "--pj-bg": PROJECT_CTA.bg,
          "--pj-fg": PROJECT_CTA.fg,
          "--y": `${(y * (PROJECTS.length % 2 === 0 ? -1 : 1) * 100).toFixed(2)}%`,
        } as CSSProperties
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
          <Magnetic
            as="a"
            className="circle-btn"
            href={PROJECT_CTA.ctaHref}
            aria-label="Me contacter"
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
            href={PROJECT_CTA.ctaHref}
            strength={0.16}
            cap={6}
          >
            {PROJECT_CTA.ctaLabel}
          </Magnetic>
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
  );
}

export default function ProjectsStack() {
  const stackRef = useRef<HTMLElement>(null);
  const total = PROJECTS.length + 1;
  const ys = useProjectsProgress(stackRef, total);

  // Reveal sur le titre de la stack uniquement
  const titleRef = useReveal(".stack-title > *");

  return (
    <section className="stack" id="projects" ref={stackRef}>
      <div className="pin">
        <div
          className="sec-head stack-title"
          ref={titleRef as React.RefObject<HTMLDivElement>}
          aria-hidden="true"
        >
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

        <ProjectCta y={ys[PROJECTS.length]} />
      </div>
    </section>
  );
}
