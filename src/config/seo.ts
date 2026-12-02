import { site } from "./site";

/** 页面级 SEO：动态 document.title 与 meta description。 */
export interface PageMeta {
  title: string;
  description: string;
}

export const pageMeta = {
  home: {
    title: `${site.fullName} · ${site.role}`,
    description: `${site.name}，${site.role}。${site.intro.lead}${site.intro.project}查看网页简历与代表案例。`,
  },
  portfolio: {
    title: "作品集 · 郁国瑞 Guorui Yu",
    description: "郁国瑞的产品作品集。包含金融 App 跨市场下单、账户安全解锁、海外 KYB/KYC 复用编排、联盟返现闭环及微光 Glimmer。",
  },
  tradeOrderCase: {
    title: "跨市场下单与委托回执 · 郁国瑞",
    description: "下单后还没收到结果，用户该怎么办？体验查原订单，看一笔委托如何更新，并查看取舍与定稿验收规则。",
  },
  accountAccessCase: {
    title: "券商账户安全与证券解锁 · 郁国瑞",
    description: "体验已登录后查看持仓、继续下单和解锁过期，查看登录、换机与访问权限的产品取舍。",
  },
  glimmerCase: {
    title: "微光 Glimmer 项目案例 · 郁国瑞",
    description:
      "微光 Glimmer：基于循证心理学理念的情绪自助与自我觉察 iOS App 的产品案例——问题、架构、流程、AI 设计与安全机制。",
  },
  rebellCase: {
    title: "Rebell Group 海外商户平台案例 · 郁国瑞",
    description:
      "面向意大利市场的海外 B2B 商户平台 0→1：入驻、合规、营销、风控一体化的脱敏化产品案例。",
  },
  kycReuseCase: {
    title: "KYB 商户入驻中的 KYC 复用与合规编排 · 郁国瑞",
    description:
      "海外金融合规深度案例：基于风险等级有效期的 C 端 KYC 复用、跨端 OTP 授权、Fail-Fast 编排与 10 年审计日志设计。",
  },
  affiliateCashbackCase: {
    title: "海外联盟优惠聚合与分层返现闭环 · 郁国瑞",
    description:
      "海外商业化与增长深度案例：外部联盟接入、后台选品与分佣配置、clickref 归因对账与 Light/Full KYC 分层返现资金结算。",
  },
  glimmer: {
    title: "微光 Glimmer · 交互式产品演示",
    description:
      "体验微光 Glimmer 的情绪签到、AI 洞察、回响与心理画像核心流程。本地演示，数据保存在浏览器中。",
  },
  resume: {
    title: "简历 · 郁国瑞 Guorui Yu",
    description: `${site.name}的网页简历。查看 C 端金融 App 工作经历、微光 Glimmer 项目与教育背景。`,
  },
  privacy: {
    title: "隐私与产品边界说明 · 郁国瑞",
    description: "网站用途、微光 Glimmer Demo 数据本地化、本地 Mock AI 与产品边界说明。",
  },
  notFound: {
    title: "页面未找到 · 郁国瑞",
    description: "你访问的页面不存在，返回首页继续浏览。",
  },
} satisfies Record<string, PageMeta>;

export type PageMetaKey = keyof typeof pageMeta;

export const defaultMeta: PageMeta = pageMeta.home;
