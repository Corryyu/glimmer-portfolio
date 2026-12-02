import { useState } from "react";
import { ProjectList } from "@/components/site/ProjectList";
import { projects } from "@/config/projects";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

type FilterKey = "all" | "finance" | "ai" | "overseas";

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "全部案例" },
  { key: "finance", label: "金融与合规" },
  { key: "ai", label: "AI 独立产品" },
  { key: "overseas", label: "海外平台与增长" },
];

function matchesFilter(slug: string, filter: FilterKey) {
  if (filter === "all") return true;
  if (filter === "finance") {
    return slug === "trade-order" || slug === "device-authorization" || slug === "kyc-reuse";
  }
  if (filter === "ai") return slug === "glimmer";
  return slug === "rebell" || slug === "kyc-reuse" || slug === "affiliate-cashback";
}

export default function Portfolio() {
  useDocumentTitle("portfolio");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const filteredProjects = projects.filter((p) => matchesFilter(p.slug, activeFilter));

  return (
    <>
      <header className="site-page-intro">
        <div className="container-site">
          <h1>作品集</h1>
          <p className="case-lead">
            6 个代表性产品案例，涵盖个人投资金融 App 交易与账户安全、海外 KYB/KYC 合规编排、联盟返现商业化闭环，以及独立设计与开发的 AI 情绪产品。
          </p>
          <div className="filter-bar" role="tablist" aria-label="按领域筛选作品">
            {filters.map((f) => {
              const count = projects.filter((p) => matchesFilter(p.slug, f.key)).length;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === f.key}
                  className="filter-pill"
                  data-active={activeFilter === f.key}
                  onClick={() => setActiveFilter(f.key)}
                >
                  <span>{f.label}</span>
                  <span className="filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>
      <div className="container-site site-document-page">
        <ProjectList key={activeFilter} projects={filteredProjects} heading="h2" showStatus />
      </div>
    </>
  );
}
