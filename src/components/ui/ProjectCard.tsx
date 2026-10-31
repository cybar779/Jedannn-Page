import { useEffect, useState, type MouseEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { site, type Project } from "@/config/site";

const previewFiles = import.meta.glob("../../../public/projects/*.{webp,png,jpg,jpeg}", {
  eager: true,
  import: "default",
  query: "?url",
}) as Record<string, string>;

function localPreview(path: string): string | null {
  const file = path.split("/").pop();
  if (!file) return null;
  const match = Object.entries(previewFiles).find(([key]) => key.endsWith(`/${file}`));
  return match ? match[1] : null;
}

function ThemeShot({ project }: { project: Project }) {
  const [isDark, setIsDark] = useState<boolean | null>(null);
  const darkSrc = localPreview(project.preview.dark);
  const lightSrc = localPreview(project.preview.light);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setIsDark(root.classList.contains("dark"));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const useLightFallback = isDark && Boolean(project.preview.darkUsesLightImage);
  const activeSrc = isDark ? (useLightFallback ? lightSrc : darkSrc) : lightSrc;

  return (
    <div className={`shot${useLightFallback ? " shot--light-fallback" : ""}`} data-kind={project.preview.kind}>
      <div className="shot__mock" aria-hidden="true">
        <div className="shot__bar">
          <span />
          <span />
          <span />
          <i>{project.domain}</i>
        </div>
        <div className="shot__body">
          <b />
          <b />
          <div className="shot__grid">
            <i />
            <i />
            <i />
            <i />
          </div>
          <b className="is-short" />
        </div>
      </div>
      {isDark !== null && activeSrc ? (
        <img
          className="shot__img"
          src={activeSrc}
          alt=""
          width={1536}
          height={960}
          loading="lazy"
          decoding="async"
        />
      ) : null}
      {useLightFallback ? <span className="shot__vignette" aria-hidden="true" /> : null}
    </div>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  function onMove(event: MouseEvent<HTMLElement>) {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - bounds.top}px`);
  }

  const content = (
    <>
      <div className="project-card__media">
        <div className="project-card__browser">
          <div className="project-card__browserbar">
            <span />
            <span />
            <span />
            <span className="project-card__browser-domain">{project.domain}</span>
          </div>
          <ThemeShot project={project} />
        </div>
      </div>
      <div className="project-card__body">
        <div className="project-card__topline">
          <p className="project-card__index">{project.index}</p>
          {project.stat ? (
            <span className="project-card__stat">
              {project.stat.value} {project.stat.label}
            </span>
          ) : null}
          <span className="status-chip">{project.status}</span>
        </div>
        <div className="project-card__heading">
          <h3>{project.title}</h3>
          <p className="project-card__domain">{project.domain}</p>
        </div>
        <p className="project-card__tagline">{project.tagline}</p>
        {featured ? <p className="project-card__desc">{project.description}</p> : null}
        <ul className="project-card__features">
          {project.features.slice(0, 4).map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="project-card__bottom">
          <ul className="tag-list">
            {project.tags.slice(0, 4).map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <span className="project-card__cta">
            {project.href ? site.labels.openWebsite : site.labels.comingSoon}
            {project.href ? <ArrowUpRight aria-hidden="true" strokeWidth={1.75} /> : null}
          </span>
        </div>
      </div>
    </>
  );

  return (
    <article
      className={`project-card${featured ? " project-card--featured" : ""}`}
      onMouseMove={onMove}
    >
      {project.href ? (
        <a
          className="project-card__link"
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${site.labels.openProject} ${project.title} (${site.labels.newTab})`}
        >
          {content}
        </a>
      ) : (
        <div className="project-card__link" aria-disabled="true">
          {content}
        </div>
      )}
    </article>
  );
}
