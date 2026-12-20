import { profile } from "@/data/profile";

export function ProjectsList() {
  return (
    <section className="projects-section enter" style={{ animationDelay: "4.1s" }} aria-labelledby="projects-heading">
      <h3 className="section-heading" id="projects-heading">{profile.projectsHeading}</h3>
      <ul className="project-list grid">
        {profile.projects.map((project) => (
          <li className="project-row" key={project.name}>
            <strong>{project.name}</strong><span className="arrow" aria-hidden="true">{profile.arrow}</span><span>{project.description}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
