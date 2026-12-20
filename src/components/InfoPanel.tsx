import { profile } from "@/data/profile";
import { RoleTypewriter } from "./RoleTypewriter";
import { SkillPills } from "./SkillPills";
import { ProjectsList } from "./ProjectsList";
import { ActionBar } from "./ActionBar";

export function InfoPanel() {
  return (
    <section className="panel info-panel relative flex min-w-0 flex-col" aria-labelledby="info-heading">
      <div className="panel-sheen" aria-hidden="true" />
      <div className="info-content relative flex flex-1 flex-col">
        <h2 id="info-heading" className="panel-heading info-heading">{profile.infoHeading}</h2>
        <p className="prompt enter" style={{ animationDelay: "0.7s" }}>{profile.prompt}</p>
        <h1 className="profile-name enter" style={{ animationDelay: "1.4s" }}><span>{profile.name}</span></h1>
        <RoleTypewriter />
        <dl className="info-rows grid">
          {profile.rows.map((row, index) => (
            <div className="info-row enter" key={row.label} style={{ animationDelay: `${2.53 + index * 0.18}s` }}>
              <dt>{row.label}<span className="arrow" aria-hidden="true">{profile.arrow}</span></dt><dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        <SkillPills />
        <ProjectsList />
        <ActionBar />
      </div>
    </section>
  );
}
