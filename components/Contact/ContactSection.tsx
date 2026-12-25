import Magnetic from "@/components/ui/Magnetic";
import Badge from "@/components/ui/Badge";
import { SITE } from "@/lib/site";

export default function ContactSection() {
  return (
    <section className="block alt final" id="contact">
      <span className="ghost" aria-hidden="true">
        TSITO
      </span>
      <div className="contact-wrap">
        <div className="sec-head" style={{ margin: 0 }}>
          <span className="tag tilt">DÉVELOPPEUR WEB</span>
          <h2>
            PARLONS
            <br />
            PROJET
          </h2>
        </div>
        <p className="contact-intro">
          Une idée, un site à créer, une application à lancer ? Écrivez-moi, je
          vous réponds rapidement.
        </p>

        <ul className="contact-grid">
          <li>
            <Magnetic
              as="a"
              className="contact-card"
              href={SITE.phoneHref}
              strength={0.08}
              cap={4}
            >
              <span className="cc-ico" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <span className="cc-body">
                <span className="cc-label">TÉLÉPHONE</span>
                <b className="cc-value">{SITE.phone}</b>
              </span>
            </Magnetic>
          </li>

          <li>
            <Magnetic
              as="a"
              className="contact-card"
              href={`mailto:${SITE.email}`}
              strength={0.08}
              cap={4}
            >
              <span className="cc-ico" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </span>
              <span className="cc-body">
                <span className="cc-label">EMAIL</span>
                <b className="cc-value">{SITE.email}</b>
              </span>
            </Magnetic>
          </li>

          <li>
            <span className="contact-card contact-card--static">
              <span className="cc-ico" aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <span className="cc-body">
                <span className="cc-label">LOCALISATION</span>
                <b className="cc-value">{SITE.city}</b>
              </span>
            </span>
          </li>
        </ul>

        <div className="contact-actions">
          <Magnetic
            as="a"
            className="btn-red"
            href={`mailto:${SITE.email}`}
            strength={0.24}
            cap={12}
          >
            ÉCRIVEZ-MOI
          </Magnetic>
          <Badge
            available={SITE.available}
            className="badge--contact"
            label="Disponible pour un projet"
          />
        </div>

        <ul className="contact-socials" aria-label="Réseaux sociaux">
          <li>
            <Magnetic
              as="a"
              href={SITE.socials.facebook}
              aria-label="Facebook"
              strength={0.16}
              cap={6}
            >
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="12" fill="currentColor" />
                <path
                  fill="var(--paper)"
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
                <circle cx="12" cy="12" r="12" fill="currentColor" />
                <path
                  fill="var(--paper)"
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
                <rect width="24" height="24" rx="7" fill="currentColor" />
                <rect
                  x="5.5"
                  y="5.5"
                  width="13"
                  height="13"
                  rx="4"
                  fill="none"
                  stroke="var(--paper)"
                  strokeWidth="1.7"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="3.1"
                  fill="none"
                  stroke="var(--paper)"
                  strokeWidth="1.7"
                />
                <circle cx="16.1" cy="7.9" r="1" fill="var(--paper)" />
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
                <rect y="3" width="24" height="18" rx="5" fill="currentColor" />
                <path fill="var(--paper)" d="M10 8.7v6.6l5.5-3.3z" />
              </svg>
            </Magnetic>
          </li>
        </ul>

        <p className="foot">
          © 2026 {SITE.name} · {SITE.city}
        </p>
      </div>
    </section>
  );
}
