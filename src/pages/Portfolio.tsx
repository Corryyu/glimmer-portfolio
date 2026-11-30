import { ProjectCard } from "@/components/site/ProjectCard";
import { glimmerFilm } from "@/config/glimmerFilm";
import { projects } from "@/config/projects";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export default function Portfolio() {
  useDocumentTitle("portfolio");

  return (
    <div className="container-site portfolio-page">
      <div className="portfolio-intro">
        <h1>作品集</h1>
        <p>推演券商 App 的跨市场委托和证券解锁，查看规则、交互与验收如何对齐。也可以浏览微光 Glimmer 和海外商户平台案例。</p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} heading="h2" film={project.preview === "glimmer" ? glimmerFilm : undefined} />
        ))}
      </div>
    </div>
  );
}
