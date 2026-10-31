import { site } from "@/config/site";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const liveCount = site.projects.filter((project) => project.status === "Live").length;

export function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="shell">
        <SectionTitle
          title={site.navigation.projects}
          id="projects-title"
          meta={`${liveCount} ${site.labels.live}`}
        />
        <Reveal className="project-grid">
          {site.projects.map((project, index) => (
            <RevealItem key={project.id}>
              <ProjectCard project={project} featured={index === 0} />
            </RevealItem>
          ))}
        </Reveal>
        {site.comingSoon.length > 0 ? (
          <ul className="soon-list">
            {site.comingSoon.map((item) => (
              <li key={item.title} className="soon-card" aria-disabled="true">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span>{item.status ?? site.labels.comingSoon}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
