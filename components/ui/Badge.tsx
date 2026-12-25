import { SITE } from "@/lib/site";

type BadgeProps = {
  available?: boolean;
  className?: string;
  /** Texte affiché quand dispo (par défaut "Disponible") */
  label?: string;
};

/**
 * Badge de disponibilité : point vert qui pulse quand dispo,
 * sinon contour noir sans animation.
 */
export default function Badge({
  available = SITE.available,
  className = "",
  label,
}: BadgeProps) {
  const text = available ? (label ?? "Disponible") : "Indisponible";
  return (
    <span
      className={`badge ${className}`.trim()}
      data-available={available ? "true" : "false"}
    >
      <i aria-hidden="true"></i>
      <span>{text}</span>
    </span>
  );
}
