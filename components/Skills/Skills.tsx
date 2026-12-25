import { SKILLS } from "@/lib/skills";
import SkillBand from "./SkillBand";

export default function Skills() {
  return (
    <section className="block" id="skills">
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
