import { Link } from "react-router-dom";
import { CaseChapter, CaseStudy, DecisionList } from "@/components/site/CaseStudy";
import { KycReuseDemo } from "@/components/site/KycReuseDemo";
import { rebellDeepCases, type RebellDeepKind } from "@/config/rebellDeepCases";
import { rebellDeepProjects, rebellProject } from "@/config/projects";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

const kycChapters = {
  simulator: "复用决策模拟",
  overview: "背景与核心指标",
  flow: "端到端编排流程",
  rules: "边界与审计机制",
  decisions: "关键产品取舍",
} as const;

const cashbackChapters = {
  overview: "背景与核心机制",
  flow: "四阶段商业闭环",
  rules: "KYC 分层资金与归因",
  decisions: "关键产品取舍",
} as const;

export default function RebellDeepCase({ kind }: { kind: RebellDeepKind }) {
  const data = rebellDeepCases[kind];
  const isKyc = kind === "kyc-reuse";
  const related = rebellDeepProjects[isKyc ? "affiliate-cashback" : "kyc-reuse"];
  useDocumentTitle(isKyc ? "kycReuseCase" : "affiliateCashbackCase");

  const chapters = isKyc ? kycChapters : cashbackChapters;

  return (
    <CaseStudy
      key={kind}
      tone={data.tone}
      title={data.title}
      description={data.description}
      ownership={data.ownership}
      facts={data.facts}
      chapters={chapters}
      note={data.note}
      chapterAction={isKyc ? {
        id: "simulator",
        label: "体验复用决策模拟",
        detail: { id: "decisions", label: "看关键产品取舍" },
      } : undefined}
    >
      {isKyc && (
        <CaseChapter id="simulator" title={kycChapters.simulator}>
          <KycReuseDemo />
        </CaseChapter>
      )}

      <CaseChapter id="overview" title={chapters.overview}>
        <p className="mt-4 max-w-prose text-sm leading-relaxed text-ink-secondary">{data.summary}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {data.highlights.map((item) => (
            <div key={item.label} className="card">
              <p className="text-xs font-medium text-ink-tertiary">{item.label}</p>
              <p className="mt-1.5 text-lg font-bold tracking-tight text-ink">{item.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.detail}</p>
            </div>
          ))}
        </div>
      </CaseChapter>

      <CaseChapter id="flow" title={chapters.flow}>
        <ol className="rebell-deep-flow">
          {data.flow.map((item) => (
            <li key={item.step} className="card">
              <span className="rebell-deep-step">{item.step}</span>
              <div>
                <h3 className="font-semibold text-ink">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </CaseChapter>

      <CaseChapter id="rules" title={chapters.rules}>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {data.rules.map((rule) => (
            <div key={rule.label} className="card">
              <h3 className="font-semibold text-ink">{rule.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{rule.detail}</p>
            </div>
          ))}
        </div>
      </CaseChapter>

      <CaseChapter id="decisions" title={chapters.decisions}>
        <DecisionList decisions={data.decisions} />
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <Link to={related.casePath} className="site-text-link">
            继续阅读 {related.name} →
          </Link>
          <Link to={rebellProject.casePath} className="site-text-link">
            查看 Rebell 商户平台总览 →
          </Link>
        </div>
      </CaseChapter>
    </CaseStudy>
  );
}
