import { Link } from "react-router-dom";
import type { ProjectSummary } from "@/config/projects";
import { SpotlightCard } from "./SpotlightCard";

function getDomainMeta(slug: string) {
  if (slug === "glimmer") return { label: "AI 独立产品", tone: "glimmer" as const };
  if (slug === "trade-order" || slug === "device-authorization") return { label: "金融 · 券商 App", tone: "finance" as const };
  return { label: "海外 B2B2C 平台", tone: "default" as const };
}

export function ProjectList({ projects, heading: Heading, showStatus = false }: {
  projects: readonly ProjectSummary[];
  heading: "h2" | "h3" | "h4";
  showStatus?: boolean;
}) {
  return (
    <ul className="project-list" role="list">
      {projects.map((project, index) => {
        const domain = getDomainMeta(project.slug);
        return (
          <li
            key={project.slug}
            id={project.slug}
            className="project-list-cell section-anchor"
            tabIndex={-1}
            data-reveal
            data-reveal-delay={String(Math.min(index + 1, 4))}
          >
            <SpotlightCard className="project-list-item" tone={domain.tone}>
              <div className="project-list-main">
                <div className="project-list-badges">
                  <span className="domain-pill" data-tone={domain.tone}>{domain.label}</span>
                  {showStatus && (
                    <span className="status-pill">
                      {project.status}{project.redacted ? " · 脱敏案例" : ""}
                    </span>
                  )}
                </div>
                <Heading className="project-list-title">
                  <Link to={project.casePath} className="project-list-title-link">
                    {project.name}
                  </Link>
                </Heading>
                <p className="project-list-role">{project.role}</p>
              </div>
              <div className="project-list-actions">
                <Link to={project.casePath} className="project-action-btn">
                  <span>阅读案例</span>
                  <span className="action-arrow" aria-hidden="true">→</span>
                  <span className="sr-only"> · {project.name}</span>
                </Link>
                {project.demoPath && (
                  <Link to={project.demoPath} className="project-action-secondary">
                    体验 Demo<span className="sr-only"> · {project.name}</span>
                  </Link>
                )}
              </div>
            </SpotlightCard>
          </li>
        );
      })}
    </ul>
  );
}
