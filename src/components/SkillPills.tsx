import { profile } from "@/data/profile";

export function SkillPills() {
  return (
    <section className="skills-section enter" style={{ animationDelay: "3.2s" }} aria-labelledby="stack-heading">
      <h3 className="section-heading" id="stack-heading">{profile.stackHeading}</h3>
      <ul className="skill-grid grid grid-cols-2 gap-2 min-[900px]:grid-cols-4">
        {profile.skills.map((skill, index) => (
          <li className={`skill-pill pill-${skill.color} ${skill.core ? "core" : ""}`} key={skill.name}
            style={{ animationDuration: `${3.6 + (index % 4) * 0.7}s` }}>
            <span>{skill.name}</span>{skill.core && <small>{profile.coreLabel}</small>}
          </li>
        ))}
      </ul>
    </section>
  );
}
