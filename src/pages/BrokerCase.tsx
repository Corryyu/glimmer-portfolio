import { Link } from "react-router-dom";
import { AccountAccessDemo } from "@/components/site/AccountAccessDemo";
import { BrokerTradeDemo } from "@/components/site/BrokerTradeDemo";
import { CaseChapter, CaseStudy, DecisionList } from "@/components/site/CaseStudy";
import { AccountAccessPreview } from "@/components/site/ProjectPreview";
import { brokerCases } from "@/config/brokerCases";
import { brokerCaseLabId, brokerProjects, type BrokerCaseKind } from "@/config/projects";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

const chapters = {
  [brokerCaseLabId]: "关键体验",
  decisions: "产品取舍",
  verification: "验收证据",
  scenario: "完整场景",
  delivery: "我的交付",
};

export default function BrokerCase({ kind }: { kind: BrokerCaseKind }) {
  const trade = kind === "trade-order";
  const content = brokerCases[kind];
  const project = brokerProjects[kind];
  const related = brokerProjects[trade ? "device-authorization" : "trade-order"];
  useDocumentTitle(trade ? "tradeOrderCase" : "accountAccessCase");

  return (
    <CaseStudy
      key={kind}
      tone="finance"
      title={content.title}
      description={content.description}
      ownership={content.ownership}
      facts={["券商 App", project.status]}
      cover={trade ? undefined : <AccountAccessPreview />}
      chapters={chapters}
      chapterAction={content.labAction ? {
        id: brokerCaseLabId,
        label: content.labAction,
        detail: { id: "decisions", label: "看取舍与验收" },
      } : undefined}
    >
      <CaseChapter id={brokerCaseLabId} title={chapters[brokerCaseLabId]}>
        <p className="broker-case-paragraph">{content.labIntro}</p>
        {trade ? <BrokerTradeDemo /> : <AccountAccessDemo />}
      </CaseChapter>

      <CaseChapter id="decisions" title={chapters.decisions}>
        <div className="broker-case-comparison">
          <h3>{content.comparison.question}</h3>
          <div className="broker-case-options">
            {content.comparison.options.map((option) => (
              <div key={option.title} data-selected={option.selected}>
                <p className="broker-case-option-label">{option.label}</p>
                <h4>{option.title}</h4>
                <p>{option.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <DecisionList decisions={content.decisions} />
      </CaseChapter>

      <CaseChapter id="verification" title={chapters.verification}>
        <div className="broker-case-evidence">
          <p>{content.evidence.source}</p>
          <h3>{content.evidence.title}</h3>
          <dl>
            <div><dt>初始状态</dt><dd>{content.evidence.given}</dd></div>
            <div><dt>操作</dt><dd>{content.evidence.action}</dd></div>
            <div><dt>验收标准</dt><dd>{content.evidence.expected}</dd></div>
          </dl>
        </div>
        <details className="site-disclosure broker-case-more-checks">
          <summary><span>更多验收用例</span><span className="disclosure-mark" aria-hidden="true" /></summary>
          <dl className="broker-case-checks">
            {content.checks.map((check) => (
              <div key={check.scenario}>
                <dt>{check.scenario}</dt>
                <dd>{check.expected}</dd>
              </div>
            ))}
          </dl>
        </details>
      </CaseChapter>

      <CaseChapter id="scenario" title={chapters.scenario}>
        <p className="broker-case-paragraph">{content.scenario}</p>
        <ol className="broker-case-flow">
          {content.flow.map((step) => (
            <li key={step.label}><h3>{step.label}</h3><p>{step.detail}</p></li>
          ))}
        </ol>
      </CaseChapter>

      <CaseChapter id="delivery" title={chapters.delivery}>
        <dl className="broker-case-checks broker-case-deliverables">
          {content.contributions.map((item) => (
            <div key={item.label}><dt>{item.label}</dt><dd>{item.detail}</dd></div>
          ))}
        </dl>
        <p className="broker-case-paragraph">{content.delivery}</p>
        <Link className="site-text-link broker-case-related" to={related.casePath}>继续阅读 {related.name} →</Link>
      </CaseChapter>
    </CaseStudy>
  );
}
