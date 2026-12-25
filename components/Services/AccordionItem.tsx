"use client";
import { useId } from "react";
import Magnetic from "@/components/ui/Magnetic";
import { Service } from "@/lib/services";

type AccordionItemProps = {
  service: Service;
  open: boolean;
  onToggle: () => void;
};

/**
 * Un volet de l'accordéon :
 * - Bouton (numéro + titre + flèche)
 * - Panneau avec grille 2 colonnes (bullets + description)
 *
 * L'animation `grid-template-rows: 0fr → 1fr` est gérée en CSS
 * via la classe `.open` sur `.acc-item`.
 */
export default function AccordionItem({
  service,
  open,
  onToggle,
}: AccordionItemProps) {
  const uid = useId();
  const buttonId = `acc-btn-${uid}`;
  const panelId = `acc-panel-${uid}`;

  return (
    <div className={`acc-item${open ? " open" : ""}`}>
      <h3 className="acc-h">
        <button
          id={buttonId}
          className="acc-btn"
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <span className="acc-n">{service.number}</span>
          <span className="acc-t">{service.title}</span>
          <Magnetic
            as="span"
            className="acc-arrow"
            aria-hidden="true"
            strength={0.16}
            cap={6}
          >
            <svg
              viewBox="0 0 26 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 7h23M18 1l6 6-6 6" />
            </svg>
          </Magnetic>
        </button>
      </h3>
      <div
        className="acc-panel"
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
      >
        <div className="acc-inner">
          <div className="acc-body">
            <ul>
              {service.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
            <p>{service.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
