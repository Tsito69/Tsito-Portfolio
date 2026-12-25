import { SITE } from "@/lib/site";

type BadgeProps = {
  available?: boolean;
  className?: string;
};

/**
 * Badge de disponibilité : point vert qui pulse quand dispo,
 * sinon contour noir sans animation.
 */
export default function Badge({
  available = SITE.available,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`badge ${className}`.trim()}
      data-available={available ? "true" : "false"}
    >
      <i aria-hidden="true"></i>
      <span>{available ? "Disponible" : "Indisponible"}</span>
    </span>
  );
}
