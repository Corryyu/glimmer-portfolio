import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatedAccordionItem } from "@/components/site/AnimatedAccordion";
import { InteractiveOrderPreview } from "@/components/site/InteractiveOrderPreview";
import { ProjectFilm } from "@/components/site/ProjectFilm";
import { ProjectList } from "@/components/site/ProjectList";
import { glimmerFilm } from "@/config/glimmerFilm";
import { toolCategories } from "@/config/home";
import { brokerCaseLabId, brokerProjects, glimmerProfileDecisionId, glimmerProject, rebellDeepProjects, rebellProject } from "@/config/projects";
import { workExperience } from "@/config/resume";
import { site } from "@/config/site";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

const tradeProject = brokerProjects["trade-order"];
const otherProjects = [
  brokerProjects["device-authorization"],
  rebellDeepProjects["kyc-reuse"],
  rebellDeepProjects["affiliate-cashback"],
  rebellProject,
];

const specHighlights = [
  { label: "产品经验", value: "4 年+ · 金融 App 与海外 C/B 端" },
  { label: "独立落地", value: "微光 Glimmer · iOS SwiftUI 全栈验证" },
  { label: "AI 工作流", value: "PRD 产出效率 3× · 跨国英文交付" },
  { label: "技术背景", value: "利兹大学 CS 硕士（Distinction）" },
] as const;

export default function Home() {
  useDocumentTitle("home");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");
  const copyTimeout = useRef<number>();

  useEffect(() => () => window.clearTimeout(copyTimeout.current), []);

  async function copyEmail() {
    window.clearTimeout(copyTimeout.current);
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
    copyTimeout.current = window.setTimeout(() => setCopyStatus("idle"), 2600);
  }

  return (
    <div className="home-page">
      <section className="hero-band" aria-labelledby="home-title">
        <div className="container-site home-hero">
          <div className="hero-main">
            <div className="hero-title-col hero-stagger-1">
              <p className="hero-role-caption">{site.role} · {site.tagline}</p>
              <h1 id="home-title">{site.name}</h1>
            </div>

            <div className="hero-copy-col">
              <p className="hero-intro hero-stagger-2">
                {site.intro.lead}<span className="whitespace-nowrap">{site.intro.project}</span>
              </p>

              <div className="hero-cta-row hero-stagger-3">
                <Link to={{ hash: "#financial-work" }} className="site-button site-button--primary">
                  <span>金融产品设计</span>
                  <span className="btn-arrow-down" aria-hidden="true">↓</span>
                </Link>
                <Link to={{ hash: "#glimmer-work" }} className="site-button">
                  <span>{glimmerProject.name}</span>
                  <span className="btn-arrow-down" aria-hidden="true">↓</span>
                </Link>
                <Link to="/resume" className="site-text-link hero-resume-link">
                  查看在线简历
                </Link>
              </div>
            </div>
          </div>

          <dl className="hero-spec-strip hero-stagger-4" aria-label="核心履历摘要">
            {specHighlights.map((item) => (
              <div key={item.label} className="hero-spec-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="selected-work" className="section-anchor work-section" tabIndex={-1} aria-labelledby="work-title">
        <div className="container-site section-heading work-heading" data-reveal>
          <h2 id="work-title">精选项目</h2>
          <Link to="/portfolio" className="site-text-link">查看全部作品</Link>
        </div>

        <article id="financial-work" className="featured-band featured-band--finance section-anchor" tabIndex={-1} aria-labelledby="financial-work-title">
          <div className="container-site feature-layout" data-reveal>
            <div className="feature-copy">
              <p className="feature-meta">
                <span>01</span>
                <span aria-hidden="true">/</span>
                <span>金融 · 券商 App</span>
              </p>
              <h3 id="financial-work-title">{tradeProject.name}</h3>
              <p>点了买入，回执却迟迟没到。再按一次可能多买一笔，我通过状态分层与防呆引导，让用户先查刚才那笔委托。</p>
              <p className="feature-scope">港美沪深交易规则 · 状态流转原型 · PRD 与验收用例</p>
            </div>

            <InteractiveOrderPreview />

            <div className="feature-actions">
              <Link to={{ pathname: tradeProject.casePath, hash: `#${brokerCaseLabId}` }} className="site-button site-button--primary">
                <span>试着查这笔订单</span>
                <span className="action-arrow" aria-hidden="true">→</span>
              </Link>
              <Link to={tradeProject.casePath} className="site-text-link">
                阅读完整案例
              </Link>
            </div>
          </div>
        </article>

        <article id="glimmer-work" className="featured-band featured-band--glimmer section-anchor" tabIndex={-1} aria-labelledby="glimmer-work-title">
          <div className="container-site feature-layout feature-layout--reverse" data-reveal>
            <div className="feature-copy">
              <p className="feature-meta">
                <span>02</span>
                <span aria-hidden="true">/</span>
                <span>AI 独立产品 · iOS SwiftUI</span>
              </p>
              <h3 id="glimmer-work-title">{glimmerProject.name}</h3>
              <p>我独立设计和开发这款 iOS 情绪记录 App。AI 基于心理学框架给出观察，但必须经由用户确认后才写入长期画像。</p>
              <p className="feature-scope">用户主权画像 · 多模型 Prompt 评估 · 高风险危机熔断</p>
            </div>

            <div className="feature-media">
              <ProjectFilm film={glimmerFilm} title={glimmerProject.name}>
                <img
                  src={glimmerFilm.poster}
                  width={glimmerFilm.width}
                  height={glimmerFilm.height}
                  alt="微光的情绪签到界面，记下开完会后还在反复想刚才说的话。"
                  loading="lazy"
                  decoding="async"
                />
              </ProjectFilm>
            </div>

            <div className="feature-actions">
              <Link to={{ pathname: glimmerProject.casePath, hash: `#${glimmerProfileDecisionId}` }} className="site-button site-button--primary">
                <span>看画像确认的设计</span>
                <span className="action-arrow" aria-hidden="true">→</span>
              </Link>
              <Link to="/glimmer" className="site-text-link">
                体验 Web Demo
              </Link>
            </div>
          </div>
        </article>

        <section className="container-site more-work" aria-labelledby="more-work-title">
          <div className="section-heading" data-reveal>
            <h3 id="more-work-title">更多案例</h3>
          </div>
          <ProjectList projects={otherProjects} heading="h4" showStatus startIndex={3} />
        </section>
      </section>

      <section id="about" className="home-background section-anchor" tabIndex={-1} aria-labelledby="about-title">
        <div className="container-site">
          <div className="about-section" data-reveal>
            <div className="about-copy">
              <h2 id="about-title">关于我</h2>
              <p>{site.introExtended}</p>
              <p>做海外产品时，我用英文与跨国团队交付。做 Glimmer 时，我把长期画像留给用户确认，AI 提供观察视角和可尝试的小行动。</p>
              <dl className="about-facts">
                <div>
                  <dt>教育</dt>
                  <dd>英国利兹大学 · 高级计算机科学硕士（Distinction）</dd>
                </div>
                <div>
                  <dt>语言</dt>
                  <dd>中文 · English（工作语言）</dd>
                </div>
              </dl>
            </div>

            <div className="about-experience">
              <div className="section-heading experience-heading">
                <h3>工作经历</h3>
                <Link to="/resume" className="site-text-link">查看完整简历</Link>
              </div>
              <div className="experience-list">
                {workExperience.map((work, index) => (
                  <AnimatedAccordionItem
                    key={work.company ?? work.role}
                    defaultOpen={index === 0}
                    title={work.company ?? work.role}
                    subtitle={work.company ? `${work.role} · ${work.period}` : work.period}
                  >
                    <p className="experience-detail">{work.bullets[0]}</p>
                    {work.cases && (
                      <div className="experience-case-links">
                        {work.cases.map((item) => (
                          <Link key={item.to} to={item.to} className="site-text-link">
                            {item.label} →
                          </Link>
                        ))}
                      </div>
                    )}
                  </AnimatedAccordionItem>
                ))}
              </div>
            </div>
          </div>

          <section className="home-tools" aria-labelledby="tools-title" data-reveal>
            <h3 id="tools-title">常用工具与技术</h3>
            <dl className="tool-list" aria-label="工具与技术">
              {toolCategories.map((category) => (
                <div key={category.label}>
                  <dt>{category.label}</dt>
                  <dd>{category.items}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </section>

      {site.contact.email && (
        <section className="container-site home-contact-section" aria-labelledby="contact-title" data-reveal>
          <div className="home-contact">
            <div>
              <h2 id="contact-title">联系我</h2>
              <p className="contact-subtitle">欢迎交流金融 App 或 AI C 端产品机会，可按需提供详细 PRD 与原型。</p>
            </div>
            <div className="contact-actions">
              <a href={`mailto:${site.contact.email}`} className="contact-email-link">{site.contact.email}</a>
              <button type="button" className="site-button" onClick={copyEmail} data-copied={copyStatus === "copied"}>
                {copyStatus === "copied" ? "已复制" : "复制邮箱"}
              </button>
              <p role="status" className={copyStatus === "failed" ? "contact-status" : "sr-only"}>
                {copyStatus === "copied" && "邮箱已复制到剪贴板"}
                {copyStatus === "failed" && "复制失败，可以直接点击邮箱。"}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
