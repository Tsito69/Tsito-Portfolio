import Image from "next/image";
import { SITE } from "@/lib/site";

export default function StageStatic() {
  const quoteLines = SITE.quote.split("|");

  return (
    <div className="stage" id="stage">
      {/* Mots fantômes en arrière-plan */}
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

      <div className="txt hero-text" id="heroText">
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
          <a
            className="circle-btn magnet"
            href="#projects"
            aria-label="Voir mes projets"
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
          <a className="pill-btn magnet" href="#projects">
            Voir mes projets
          </a>
        </div>
        <p className="scroll-hint">
          <span className="mouse"></span>Défiler
        </p>
      </div>

      {/* Titres "Mon profil" et "Contact" */}
      <div
        className="txt about-title"
        id="aboutTitle"
        style={{ visibility: "hidden" }}
      >
        <span className="tag tilt">DÉVELOPPEUR WEB</span>
        <h2>
          MON
          <br />
          PROFIL
        </h2>
      </div>
      <div
        className="txt contact-title"
        id="contactTitle"
        style={{ visibility: "hidden" }}
      >
        <span className="tag tilt">DÉVELOPPEUR WEB</span>
        <h2>CONTACT</h2>
      </div>

      {/* Carte rouge */}
      <div className="red-card" id="redCard">
        <span className="kanji kf" lang="zh-Hans" aria-hidden="true">
          奇
        </span>
        <span className="kf kanji2" lang="zh-Hans" aria-hidden="true">
          码
        </span>
        <div className="reveal" id="reveal" style={{ opacity: 0 }}>
          <span
            className="badge"
            id="availBadge"
            data-available={SITE.available ? "true" : "false"}
          >
            <i></i>
            <span>{SITE.available ? "Disponible" : "Indisponible"}</span>
          </span>
          <div className="r-foot">
            <p className="find">RETROUVEZ-MOI</p>
            <ul className="socials">
              <li>
                <a
                  className="magnet"
                  href={SITE.socials.facebook}
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="12" fill="#000" />
                    <path
                      fill="#ff0000"
                      d="M13.4 19v-6.3h2.1l.4-2.5h-2.5V8.7c0-.7.3-1.2 1.3-1.2H16V5.3c-.2 0-1-.1-1.9-.1-1.9 0-3.2 1.2-3.2 3.3v1.7H8.8v2.5h2.1V19z"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  className="magnet"
                  href={SITE.socials.whatsapp}
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="12" fill="#000" />
                    <path
                      fill="#ff0000"
                      d="M8.5 6.5h2l1 2.8-1.3 1a8 8 0 0 0 3.5 3.5l1-1.3 2.8 1v2a1.5 1.5 0 0 1-1.6 1.5A10 10 0 0 1 7 8.1a1.5 1.5 0 0 1 1.5-1.6z"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  className="magnet"
                  href={SITE.socials.instagram}
                  aria-label="Instagram"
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
                </a>
              </li>
              <li>
                <a
                  className="magnet"
                  href={SITE.socials.youtube}
                  aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24">
                    <rect y="3" width="24" height="18" rx="5" fill="#000" />
                    <path fill="#ff0000" d="M10 8.7v6.6l5.5-3.3z" />
                  </svg>
                </a>
              </li>
            </ul>
            <a className="pill-btn pill-dark magnet" href={SITE.cvUrl}>
              Voir mon CV
            </a>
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
              {quoteLines.map((line, i) => (
                <span key={i}>
                  {line.split("").map((c, j) => (
                    <span key={j} className="ch" aria-hidden="true">
                      {c}
                    </span>
                  ))}
                  {i < quoteLines.length - 1 && <br />}
                </span>
              ))}
            </p>
            <Image
              src="/profile.png"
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
  );
}
