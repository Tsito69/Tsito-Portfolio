"use client";
import { SKILLS } from "@/lib/skills";
import SkillBand from "./SkillBand";
import { useReveal } from "@/hooks/useReveal";

export default function Skills() {
  const ref = useReveal(".sec-head > *, .band");

  return (
    <section className="block" id="skills" ref={ref}>
      <div className="sec-head">
        <span className="tag tilt">DÉVELOPPEUR WEB</span>
        <h2>
          MES
          <br />
          COMPÉTENCES
        </h2>
      </div>
      <div className="bands" aria-label="Compétences">
        <SkillBand skills={SKILLS.row1} variant="b1" />
        <SkillBand skills={SKILLS.row2} variant="b2" reverse />
        <SkillBand skills={SKILLS.row3} variant="b3" />
      </div>
    </section>
  );
}
