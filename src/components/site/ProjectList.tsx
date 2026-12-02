import { Link } from "react-router-dom";
import type { ProjectSummary } from "@/config/projects";

function getDomainLabel(slug: string) {
  if (slug === "glimmer") return "AI 独立产品";
  if (slug === "trade-order" || slug === "device-authorization") return "金融 · 券商 App";
  return "海外商户平台";
}

export function ProjectList({ projects, heading: Heading, showStatus = false, startIndex = 1 }: {
  projects: readonly ProjectSummary[];
  heading: "h2" | "h3" | "h4";
  showStatus?: boolean;
  startIndex?: number;
}) {
  return (
    <ul className="project-list" role="list">
      {projects.map((project, index) => {
        const number = String(startIndex + index).padStart(2, "0");
        return (
          <li
            key={project.slug}
            id={project.slug}
            className="project-list-item section-anchor"
            tabIndex={-1}
            data-reveal
            data-reveal-delay={String(Math.min(index + 1, 4))}
          >
            <span className="project-list-index" aria-hidden="true">{number}</span>

            <div className="project-list-head">
              <Heading className="project-list-title">
                <Link to={project.casePath} className="project-list-title-link">
                  {project.name}
                </Link>
              </Heading>
              <p className="project-list-meta">
                <span>{getDomainLabel(project.slug)}</span>
                {showStatus && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{project.status}{project.redacted ? " · 脱敏案例" : ""}</span>
                  </>
                )}
              </p>
            </div>

            <p className="project-list-role">{project.role}</p>

            <div className="project-list-actions">
              <Link to={project.casePath} className="project-list-link">
                <span>阅读案例</span>
                <span className="action-arrow" aria-hidden="true">→</span>
                <span className="sr-only"> · {project.name}</span>
              </Link>
              {project.demoPath && (
                <Link to={project.demoPath} className="project-list-sublink">
                  体验 Demo<span className="sr-only"> · {project.name}</span>
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
