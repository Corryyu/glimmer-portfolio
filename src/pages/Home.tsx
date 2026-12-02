import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatedAccordionItem } from "@/components/site/AnimatedAccordion";
import { InteractiveOrderPreview } from "@/components/site/InteractiveOrderPreview";
import { ProjectFilm } from "@/components/site/ProjectFilm";
import { ProjectList } from "@/components/site/ProjectList";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { glimmerFilm } from "@/config/glimmerFilm";
import { capabilities, toolCategories } from "@/config/home";
import { brokerCaseLabId, brokerProjects, glimmerProfileDecisionId, glimmerProject, rebellProject } from "@/config/projects";
import { workExperience } from "@/config/resume";
import { site } from "@/config/site";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

const tradeProject = brokerProjects["trade-order"];
const otherProjects = [brokerProjects["device-authorization"], rebellProject];

const executiveHighlights = [
  { metric: "4 年+", label: "产品全流程经验", detail: "覆盖个人投资金融 App、海外 B2B2C 平台与 AI 产品" },
  { metric: "0 → 1", label: "独立设计与开发", detail: "独立完成 iOS 原生 AI 情绪产品「微光 Glimmer」" },
  { metric: "3×", label: "AI 工作流提效", detail: "搭建 Claude 需求解析—PRD—Xray 用例自动化流程" },
  { metric: "Distinction", label: "利兹大学 CS 硕士", detail: "计算机技术背景，英语可作为跨国研发工作语言" },
] as const;

const capabilityIcons = [
  // AI 产品设计与边界
  <svg key="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
  </svg>,
  // Prompt 与输出评估
  <svg key="prompt" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 6h16M4 12h10M4 18h7" />
    <path d="m15 16 2 2 4-4" />
  </svg>,
  // 海外产品与本地化
  <svg key="global" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>,
  // 从 0 到 1 独立落地
  <svg key="build" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="14" rx="2.5" />
    <path d="m8 10 2 2-2 2M13 14h3M8 21h8" />
  </svg>,
];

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
        <div className="hero-ambient" aria-hidden="true" />
        <div className="container-site home-hero">
          <div className="hero-content">
            <div className="hero-eyebrow hero-stagger-1">
              <span className="status-pulse-dot" aria-hidden="true" />
              <span>开放新机会 · 金融 App / AI C 端产品经理</span>
            </div>

            <h1 id="home-title" className="hero-stagger-2">
              {site.name}
              <span className="hero-role-inline">{site.role} · {site.tagline}</span>
            </h1>

            <p className="hero-intro hero-stagger-3">
              {site.intro.lead}<span className="whitespace-nowrap">{site.intro.project}</span>
            </p>

            <div className="hero-cta-row hero-stagger-4">
              <Link to={{ hash: "#selected-work" }} className="site-button site-button--primary hero-primary-btn">
                <span>浏览精选案例</span>
                <span className="btn-arrow-down" aria-hidden="true">↓</span>
              </Link>
              <Link to="/resume" className="site-button">
                查看在线简历
              </Link>
              {site.contact.email && (
                <button type="button" className="site-button hero-copy-btn" onClick={copyEmail} data-copied={copyStatus === "copied"}>
                  {copyStatus === "copied" ? (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      <span>已复制邮箱</span>
                    </>
                  ) : (
                    <>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="9" y="9" width="11" height="11" rx="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      <span>复制邮箱</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <nav className="hero-shortcuts hero-stagger-4" aria-label="首页重点作品直达">
              <Link to={{ hash: "#financial-work" }} className="hero-shortcut hero-shortcut--trade">
                <span className="shortcut-dot" aria-hidden="true" />
                <span>金融交易与账户设计</span>
                <span className="shortcut-arrow" aria-hidden="true">↓</span>
              </Link>
              <Link to={{ hash: "#glimmer-work" }} className="hero-shortcut hero-shortcut--glimmer">
                <span className="shortcut-dot" aria-hidden="true" />
                <span>{glimmerProject.name}（独立 AI App）</span>
                <span className="shortcut-arrow" aria-hidden="true">↓</span>
              </Link>
            </nav>
          </div>

          <div className="hero-metrics" aria-label="核心履历亮点">
            {executiveHighlights.map((item, idx) => (
              <SpotlightCard
                key={item.label}
                className={`metric-card hero-stagger-${Math.min(idx + 2, 5)}`}
              >
                <p className="metric-value">{item.metric}</p>
                <p className="metric-label">{item.label}</p>
                <p className="metric-detail">{item.detail}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section id="selected-work" className="section-anchor work-section" tabIndex={-1} aria-labelledby="work-title">
        <div className="container-site">
          <div className="section-heading work-heading" data-reveal>
            <div>
              <p className="section-kicker">SELECTED WORK</p>
              <h2 id="work-title">精选代表项目</h2>
            </div>
            <Link to="/portfolio" className="site-text-link">
              查看全部 4 个案例 <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className="featured-stack">
            <article id="financial-work" className="section-anchor" tabIndex={-1} aria-labelledby="financial-work-title" data-reveal>
              <SpotlightCard className="featured-card featured-card--finance" tone="finance">
                <div className="feature-layout">
                  <div className="feature-copy">
                    <div className="feature-tags">
                      <span className="domain-pill" data-tone="finance">金融 · 券商 App</span>
                      <span className="status-pill">PRD 定稿 · 交互原型</span>
                    </div>
                    <h3 id="financial-work-title">{tradeProject.name}</h3>
                    <p>点了买入，回执却迟迟没到。再按一次可能多买一笔，我通过状态分层与防呆引导，让用户先查刚才那笔委托。</p>
                    <ul className="feature-highlights" aria-label="核心覆盖范围">
                      <li>港 / 美 / 沪深规则抽象</li>
                      <li>防重复下单状态机</li>
                      <li>完整验收用例与交互原型</li>
                    </ul>
                  </div>

                  <InteractiveOrderPreview />

                  <div className="feature-actions">
                    <Link to={{ pathname: tradeProject.casePath, hash: `#${brokerCaseLabId}` }} className="site-button feature-action feature-action--finance">
                      <span>试着查这笔订单</span>
                      <span className="action-arrow" aria-hidden="true">→</span>
                    </Link>
                    <Link to={tradeProject.casePath} className="site-text-link">
                      阅读完整案例
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </article>

            <article id="glimmer-work" className="section-anchor" tabIndex={-1} aria-labelledby="glimmer-work-title" data-reveal>
              <SpotlightCard className="featured-card featured-card--glimmer" tone="glimmer">
                <div className="feature-layout feature-layout--reverse">
                  <div className="feature-copy">
                    <div className="feature-tags">
                      <span className="domain-pill" data-tone="glimmer">AI 独立产品</span>
                      <span className="status-pill">iOS SwiftUI · 全栈落地</span>
                    </div>
                    <h3 id="glimmer-work-title">{glimmerProject.name}</h3>
                    <p>我独立设计和开发这款 iOS 情绪记录 App。AI 基于心理学框架给出观察，但必须经由用户确认后才写入长期画像。</p>
                    <ul className="feature-highlights" aria-label="核心设计亮点">
                      <li>用户主权与画像确认</li>
                      <li>多模型 Prompt 稳定性评估</li>
                      <li>高风险情绪危机熔断</li>
                    </ul>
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
                    <Link to={{ pathname: glimmerProject.casePath, hash: `#${glimmerProfileDecisionId}` }} className="site-button feature-action feature-action--glimmer">
                      <span>看画像确认的设计</span>
                      <span className="action-arrow" aria-hidden="true">→</span>
                    </Link>
                    <Link to="/glimmer" className="site-text-link">
                      在线体验 Web Demo
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </article>
          </div>

          <section className="more-work" aria-labelledby="more-work-title">
            <div className="section-heading" data-reveal>
              <div>
                <p className="section-kicker">MORE CASE STUDIES</p>
                <h3 id="more-work-title">更多实战案例</h3>
              </div>
            </div>
            <ProjectList projects={otherProjects} heading="h4" showStatus />
          </section>
        </div>
      </section>

      <section className="capabilities-section" aria-labelledby="capabilities-title">
        <div className="container-site">
          <div className="section-heading" data-reveal>
            <div>
              <p className="section-kicker">CORE CAPABILITIES</p>
              <h2 id="capabilities-title">核心产品能力</h2>
            </div>
          </div>
          <div className="capabilities-grid">
            {capabilities.map((cap, idx) => (
              <SpotlightCard
                key={cap.title}
                className="capability-card"
                data-reveal
                data-reveal-delay={String(idx + 1)}
              >
                <div className="capability-icon">{capabilityIcons[idx]}</div>
                <h3>{cap.title}</h3>
                <p>{cap.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="home-background section-anchor" tabIndex={-1} aria-labelledby="about-title">
        <div className="container-site">
          <div className="about-section" data-reveal>
            <div className="about-copy">
              <p className="section-kicker">BACKGROUND</p>
              <h2 id="about-title">关于我</h2>
              <p>{site.introExtended}</p>
              <p>做海外产品时，我用英文与跨国团队交付。做 Glimmer 时，我把长期画像留给用户确认，AI 提供观察视角和可尝试的小行动。</p>
              <dl className="about-facts">
                <div>
                  <dt>教育背景</dt>
                  <dd>英国利兹大学 · 高级计算机科学硕士（Distinction）</dd>
                </div>
                <div>
                  <dt>工作语言</dt>
                  <dd>中文 · English（英文 PRD 与跨国研发协作）</dd>
                </div>
                <div>
                  <dt>专注方向</dt>
                  <dd>金融交易 / 账户安全 · AI 交互与工作流落地</dd>
                </div>
              </dl>
            </div>

            <div className="about-experience">
              <div className="section-heading experience-heading">
                <h3>工作经历</h3>
                <Link to="/resume" className="site-text-link">查看完整简历 →</Link>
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
            <h3 id="tools-title">常用工具与技术栈</h3>
            <div className="tool-groups">
              {toolCategories.map((category) => (
                <div key={category.label} className="tool-group-card">
                  <p className="tool-group-label">{category.label}</p>
                  <div className="tool-pills">
                    {category.items.split(" · ").map((item) => (
                      <span key={item} className="tool-pill">{item}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>

      {site.contact.email && (
        <section className="container-site home-contact-wrap" aria-labelledby="contact-title" data-reveal>
          <SpotlightCard className="home-contact">
            <div className="contact-copy">
              <p className="section-kicker">GET IN TOUCH</p>
              <h2 id="contact-title">期待与您交流产品机会</h2>
              <p className="contact-subtitle">
                如果您正在寻找兼具金融业务深度、AI 落地能力与工程理解力的 C 端产品经理，欢迎随时联系或索取详细 PRD。
              </p>
            </div>
            <div className="contact-actions">
              <a href={`mailto:${site.contact.email}`} className="site-button site-button--primary">
                发送邮件 · {site.contact.email}
              </a>
              <button type="button" className="site-button" onClick={copyEmail}>
                {copyStatus === "copied" ? "✓ 已复制邮箱" : "复制邮箱"}
              </button>
              <Link to="/resume" className="site-text-link contact-resume-link">
                查看完整简历 →
              </Link>
              <p role="status" className={copyStatus === "failed" ? "contact-status" : "sr-only"}>
                {copyStatus === "copied" && "邮箱已复制到剪贴板"}
                {copyStatus === "failed" && "复制失败，可以直接点击邮箱。"}
              </p>
            </div>
          </SpotlightCard>
        </section>
      )}
    </div>
  );
}
