import { Link } from "react-router-dom";
import type { ProjectSummary } from "@/config/projects";

function getDomainMeta(slug: string) {
  if (slug === "glimmer") return { label: "AI 独立产品", tone: "glimmer" as const };
  if (slug === "trade-order" || slug === "device-authorization") return { label: "金融 · 券商 App", tone: "finance" as const };
  if (slug === "kyc-reuse") return { label: "海外金融合规", tone: "finance" as const };
  if (slug === "affiliate-cashback") return { label: "海外商业化与增长", tone: "overseas" as const };
  return { label: "海外商户平台", tone: "overseas" as const };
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
        const domain = getDomainMeta(project.slug);
        return (
          <li
            key={project.slug}
            id={project.slug}
            className="project-list-item section-anchor"
            data-tone={domain.tone}
            tabIndex={-1}
            style={{ animationDelay: `${index * 55}ms` }}
          >
            <div className="project-list-top">
              <span className="project-list-index" aria-hidden="true">{number}</span>
              <span className="domain-chip" data-tone={domain.tone}>
                <span className="domain-chip-dot" aria-hidden="true" />
                {domain.label}
              </span>
              {showStatus && (
                <span className="project-list-status">
                  {project.status}{project.redacted ? " · 脱敏案例" : ""}
                </span>
              )}
            </div>

            <div className="project-list-body">
              <div className="project-list-info">
                <Heading className="project-list-title">
                  <Link to={project.casePath} className="project-list-title-link">
                    {project.name}
                  </Link>
                </Heading>
                <p className="project-list-role">{project.role}</p>
              </div>

              <div className="project-list-actions">
                <Link to={project.casePath} className="project-list-cta">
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
            </div>
          </li>
        );
      })}
    </ul>
  );
}
