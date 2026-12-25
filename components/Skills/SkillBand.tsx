"use client";
import { useDragMarquee } from "@/hooks/useDragMarquee";

type SkillBandProps = {
  skills: readonly string[];
  /** b1 (noir), b2 (rouge, reverse), b3 (blanc bordé) */
  variant: "b1" | "b2" | "b3";
  /** true pour b2 : l'animation va à l'envers */
  reverse?: boolean;
};

/**
 * Une bande de compétences. Le contenu est dupliqué (2 <ul> identiques)
 * pour une boucle sans coupure dans le marquee CSS.
 */
export default function SkillBand({
  skills,
  variant,
  reverse = false,
}: SkillBandProps) {
  const bandRef = useDragMarquee<HTMLDivElement>(reverse);

  // Pour la boucle, on duplique le contenu au moins 2x pour que
  // "translateX(-50%)" retombe pile sur le début. En plus, on
  // répète les skills pour que ce soit assez large même sur très grand écran.
  const repeated = [...skills, ...skills, ...skills, ...skills];

  return (
    <div ref={bandRef} className={`band ${variant}`}>
      <div className="track">
        <ul>
          {repeated.map((s, i) => (
            <li key={`a-${i}`}>{s}</li>
          ))}
        </ul>
        <ul aria-hidden="true">
          {repeated.map((s, i) => (
            <li key={`b-${i}`}>{s}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
