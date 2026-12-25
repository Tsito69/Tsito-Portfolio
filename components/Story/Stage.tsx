"use client";
import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import { useStoryProgress } from "@/hooks/useStoryProgress";
import Magnetic from "@/components/ui/Magnetic";
import Badge from "@/components/ui/Badge";
import { SITE } from "@/lib/site";

export default function Stage() {
  const ref = useRef<HTMLElement>(null);
  const v = useStoryProgress(ref);
  const quoteLines = SITE.quote.split("|");

  const totalChars = quoteLines.join("").length;
  const c = Math.max(0, Math.min(1, (v.P - 0.4) / (0.62 - 0.4)));
  const charsToShow = Math.round(c * totalChars);

  const style = {
    "--s": v.s,
    "--a": v.a,
    "--b": v.b,
    "--d": v.d,
    "--ho": v.ho,
    "--bo": v.bo,
    "--co": v.co,
    "--io": v.io,
    "--k": v.k,
  } as CSSProperties;

  const heroVis = v.ho < 0.02 ? "hidden" : "visible";
  const aboutVis = v.bo < 0.02 ? "hidden" : "visible";
  const contactVis = v.co < 0.02 ? "hidden" : "visible";
  const revealInert = v.io < 0.5;

  return (
    <section id="story" ref={ref} className="story">
      <div className="stage" id="stage" style={style}>
        {/* Mots fantômes */}
        <span className="ghost gh g1" aria-hidden="true">
          WEB
        </span>
        <span className="ghost gh g2" aria-hidden="true">
          DEVELO
        </span>
        <span className="ghost ga g3" aria-hidden="true">
          RIANA
        </span>
        <span className="ghost ga g4" aria-hidden="true">
          TSITO
        </span>
        <span className="ghost gc g5" aria-hidden="true">
          TSITO
        </span>
        <span className="ghost gc g6" aria-hidden="true">
          IANAL
        </span>

        {/* Hero text */}
        <div
          className="txt hero-text"
          id="heroText"
          style={{ visibility: heroVis }}
        >
          <p className="hello">Salut, je suis</p>
          <h1>
            <span className="h1-name">
              Tsitoniaina{" "}
              <span className="kf h1-kf" lang="zh-Hans" aria-hidden="true">
                奇
              </span>
            </span>
            <br />
            <span className="nw">
              Rianala <span className="tag">DÉVELOPPEUR WEB</span>
            </span>
          </h1>
          <div className="cta-row">
            <Magnetic
              as="a"
              className="circle-btn"
              href="#projects"
              aria-label="Voir mes projets"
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
              href="#projects"
              strength={0.16}
              cap={6}
            >
              Voir mes projets
            </Magnetic>
          </div>
          <p className="scroll-hint">
            <span className="mouse"></span>Défiler
          </p>
        </div>

        {/* About title */}
        <div
          className="txt about-title"
          id="aboutTitle"
          style={{ visibility: aboutVis }}
        >
          <span className="tag tilt">DÉVELOPPEUR WEB</span>
          <h2>
            MON
            <br />
            PROFIL
          </h2>
        </div>

        {/* Contact title */}
        <div
          className="txt contact-title"
          id="contactTitle"
          style={{ visibility: contactVis }}
        >
          <span className="tag tilt">DÉVELOPPEUR WEB</span>
          <h2>CONTACT</h2>
        </div>

        {/* Red card */}
        <div className="red-card" id="redCard">
          <span className="kanji kf" lang="zh-Hans" aria-hidden="true">
            奇
          </span>
          <span className="kf kanji2" lang="zh-Hans" aria-hidden="true">
            码
          </span>
          <div
            className="reveal"
            id="reveal"
            inert={revealInert || undefined}
            style={{ opacity: v.io }}
          >
            <Badge available={SITE.available} />
            <div className="r-foot">
              <p className="find">SUIVEZ-MOI</p>
              <ul className="socials">
                <li>
                  <Magnetic
                    as="a"
                    href={SITE.socials.facebook}
                    aria-label="Facebook"
                    strength={0.16}
                    cap={6}
                  >
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="12" fill="#000" />
                      <path
                        fill="#ff0000"
                        d="M13.4 19v-6.3h2.1l.4-2.5h-2.5V8.7c0-.7.3-1.2 1.3-1.2H16V5.3c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.7H8.8v2.5h2.1V19z"
                      />
                    </svg>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic
                    as="a"
                    href={SITE.socials.whatsapp}
                    aria-label="WhatsApp"
                    strength={0.16}
                    cap={6}
                  >
                    <svg viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="12" fill="#000" />
                      <path
                        fill="#ff0000"
                        d="M8.5 6.5h2l1 2.8-1.3 1a8 8 0 0 0 3.5 3.5l1-1.3 2.8 1v2a1.5 1.5 0 0 1-1.6 1.5A10 10 0 0 1 7 8.1a1.5 1.5 0 0 1 1.5-1.6z"
                      />
                    </svg>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic
                    as="a"
                    href={SITE.socials.instagram}
                    aria-label="Instagram"
                    strength={0.16}
                    cap={6}
                  >
                    <svg viewBox="0 0 24 24">
                      <rect width="24" height="24" rx="7" fill="#000" />
                      <rect
                        x="5.5"
                        y="5.5"
                        width="13"
                        height="13"
                        rx="4"
                        fill="none"
                        stroke="#ff0000"
                        strokeWidth="1.7"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3.1"
                        fill="none"
                        stroke="#ff0000"
                        strokeWidth="1.7"
                      />
                      <circle cx="16.1" cy="7.9" r="1" fill="#ff0000" />
                    </svg>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic
                    as="a"
                    href={SITE.socials.youtube}
                    aria-label="YouTube"
                    strength={0.16}
                    cap={6}
                  >
                    <svg viewBox="0 0 24 24">
                      <rect y="3" width="24" height="18" rx="5" fill="#000" />
                      <path fill="#ff0000" d="M10 8.7v6.6l5.5-3.3z" />
                    </svg>
                  </Magnetic>
                </li>
              </ul>
              <Magnetic
                as="a"
                className="pill-btn pill-dark"
                href={SITE.cvUrl}
                strength={0.16}
                cap={6}
              >
                Voir mon CV
              </Magnetic>
            </div>
          </div>
        </div>

        {/* Photo polaroïd */}
        <figure className="photo-card" id="photoCard">
          <div className="card">
            <div className="photo">
              <p
                className="quote"
                id="quote"
                data-text={SITE.quote}
                aria-label={quoteLines.join(" ")}
              >
                {quoteLines.map((line, li) => {
                  const before = quoteLines.slice(0, li).join("").length;
                  return (
                    <span key={li}>
                      {line.split("").map((ch, ci) => {
                        const globalIndex = before + ci;
                        const on = globalIndex < charsToShow;
                        return (
                          <span
                            key={ci}
                            className={`ch${on ? " on" : ""}`}
                            aria-hidden="true"
                          >
                            {ch}
                          </span>
                        );
                      })}
                      {li < quoteLines.length - 1 && <br />}
                    </span>
                  );
                })}
              </p>
              <Image
                src="/image.png"
                alt="Portrait de Tsitoniaina Rianala"
                fill
                priority
                sizes="(max-width: 960px) 80vw, 340px"
                style={{ objectFit: "cover", objectPosition: "50% 85%" }}
              />
            </div>
            <figcaption>
              <strong>{SITE.name}</strong>
              <span>{SITE.role}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
