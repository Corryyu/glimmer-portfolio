import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { site } from "@/config/site";
import { resumeFiles } from "@/config/resumeFiles";
import {
  resumeSummary,
  workExperience,
  education,
  skillGroups,
} from "@/config/resume";
import { glimmerCase } from "@/config/glimmerCase";
import { useDocumentTitle } from "@/lib/useDocumentTitle";

export default function Resume() {
  useDocumentTitle("resume");
  const showDocx = resumeFiles.docx;
  const showPdf = resumeFiles.pdf;
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleCopyEmail() {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      timer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // 忽略剪贴板权限错误
    }
  }

  return (
    <>
      <header className="site-page-intro">
        <div className="container-site resume-header-grid">
          <div>
            <p className="section-kicker">CURRICULUM VITAE</p>
            <h1 className="mt-2">{site.fullName}</h1>
            <p className="mt-2 text-base font-medium text-ink-secondary">{site.role} · {site.tagline}</p>
            <div className="resume-meta-chips">
              <span>{site.contact.email}</span>
              <span>英国利兹大学 · 高级计算机科学硕士（Distinction）</span>
              <span>英语可作为工作语言</span>
            </div>
          </div>

          <div className="resume-header-actions">
            {showPdf && (
              <a href={site.resume.pdf} download className="site-button site-button--primary">
                下载 PDF 简历
              </a>
            )}
            {showDocx && (
              <a href={site.resume.docx} download className="site-button">
                下载 DOCX
              </a>
            )}
            <button type="button" className="site-button" onClick={handleCopyEmail}>
              {copied ? "✓ 已复制邮箱" : "复制邮箱"}
            </button>
          </div>
        </div>
      </header>

      <div className="container-site site-document-page resume-page-body">
        <section data-reveal>
          <h2 className="document-section-title">个人概述</h2>
          <p className="resume-summary-text">{resumeSummary}</p>
        </section>

        <section className="mt-12" data-reveal>
          <h2 className="document-section-title">工作经历</h2>
          <div className="resume-timeline">
            {workExperience.map((w, index) => (
              <article key={w.company ?? w.role} className="resume-timeline-item">
                <span className="timeline-node" data-current={index === 0} aria-hidden="true" />
                <div className="resume-timeline-card">
                  <div className="resume-entry-head">
                    <div>
                      <h3 className="resume-entry-company">{w.company ?? w.role}</h3>
                      {w.company && <p className="resume-entry-role">{w.role}</p>}
                    </div>
                    <span className="resume-entry-period">{w.period}</span>
                  </div>
                  <ul className="resume-bullet-list">
                    {w.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                  {w.cases && (
                    <div className="resume-case-links">
                      {w.cases.map((item) => (
                        <Link key={item.to} to={item.to} className="site-text-link text-sm">
                          {item.label} →
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" data-reveal>
          <h2 className="document-section-title">个人独立项目</h2>
          <SpotlightCard className="resume-project-card mt-5" tone="glimmer">
            <div className="resume-entry-head">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="resume-entry-company">微光 Glimmer</h3>
                  <span className="domain-pill" data-tone="glimmer">独立产品与开发</span>
                </div>
                <p className="resume-entry-role">AI 情绪自助与自我觉察 iOS App</p>
              </div>
              <span className="resume-entry-period">{glimmerCase.overview.period}</span>
            </div>
            <ul className="resume-bullet-list">
              <li>独立完成从用户问题、产品定位、信息架构、交互设计到 iOS 原生开发，围绕“情绪签到—AI 即时洞察—历史回看—心理画像”搭建 Now、Echo、Me 三大核心模块。</li>
              <li>基于 CBT、ACT、IFS 等心理学框架设计即时洞察、周报/月报与智能画像更新；基于 GLM、Kimi、DeepSeek 等模型开展 Prompt 迭代与输出稳定性评估，画像建议须经用户确认后生效。</li>
              <li>设计风险分流、freeze 状态下的创伤内容屏蔽及高风险危机熔断；采用本地优先存储、远程 AI 独立 opt-in 与 GDPR/CCPA 分区同意。</li>
            </ul>
            <div className="resume-case-links">
              <Link to="/portfolio/glimmer" className="site-text-link text-sm">查看项目案例 →</Link>
              <Link to="/glimmer" className="site-text-link text-sm">在线体验 Web App →</Link>
            </div>
          </SpotlightCard>
        </section>

        <section className="mt-12" data-reveal>
          <h2 className="document-section-title">教育背景</h2>
          <div className="resume-edu-grid mt-5">
            {education.map((e) => (
              <SpotlightCard key={e.school} className="resume-edu-card">
                <div className="resume-entry-head">
                  <p className="resume-entry-company">{e.school}</p>
                  <span className="resume-entry-period">{e.period}</span>
                </div>
                <p className="resume-entry-role mt-1">{e.degree}</p>
                {e.detail && <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{e.detail}</p>}
              </SpotlightCard>
            ))}
          </div>
        </section>

        <section className="mt-12" data-reveal>
          <h2 className="document-section-title">核心技能</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((g) => (
              <SpotlightCard key={g.title} className="resume-skill-card">
                <p className="tool-group-label">{g.title}</p>
                <div className="tool-pills mt-3">
                  {g.items.map((item) => (
                    <span key={item} className="tool-pill">{item}</span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {!showDocx && !showPdf && (
          <p className="mt-8 text-sm text-ink-tertiary">简历文件暂未提供，可在线查看以上内容或通过邮箱索取。</p>
        )}
      </div>
    </>
  );
}
