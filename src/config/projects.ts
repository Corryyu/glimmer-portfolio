/** 作品集项目配置——数据驱动，便于后续追加项目。 */
export type BrokerCaseKind = "trade-order" | "device-authorization";
export type RebellDeepKind = "kyc-reuse" | "affiliate-cashback";

export const brokerCaseLabId = "lab";
export const glimmerProfileDecisionId = "profile-decision";

export interface ProjectSummary {
  slug: string;
  name: string;
  role: string;
  status: string;
  casePath: string;
  demoPath?: string;
  redacted?: boolean;
}

export const brokerProjects = {
  "trade-order": {
    slug: "trade-order",
    name: "跨市场下单与委托回执",
    role: "交易规则、下单交互、委托状态与验收用例",
    status: "PRD 定稿 · 交互原型",
    casePath: "/portfolio/trade-order",
    redacted: true,
  },
  "device-authorization": {
    slug: "device-authorization",
    name: "券商账户安全与证券解锁",
    role: "账户方案、认证流程与交互原型",
    status: "产品方案 · 交互原型",
    casePath: "/portfolio/device-authorization",
    redacted: true,
  },
} satisfies Record<BrokerCaseKind, ProjectSummary>;

export const glimmerProject = {
  slug: "glimmer",
  name: "微光 Glimmer",
  role: "产品定义、信息架构、交互设计、Prompt 设计、安全策略与开发验证",
  status: "持续开发中",
  casePath: "/portfolio/glimmer",
  demoPath: "/glimmer",
} satisfies ProjectSummary;

export const rebellDeepProjects = {
  "kyc-reuse": {
    slug: "kyc-reuse",
    name: "KYB 商户入驻中的 KYC 复用与合规编排",
    role: "身份匹配与风险有效期门禁、跨端 OTP 授权、异常兜底与 10 年审计日志",
    status: "英文 PRD 定稿 · 交互模拟",
    casePath: "/portfolio/kyc-reuse",
    redacted: true,
  },
  "affiliate-cashback": {
    slug: "affiliate-cashback",
    name: "海外联盟优惠聚合与分层返现闭环",
    role: "后台分佣与内容清洗、clickref 归因追踪、KYC 分层钱包结算方案",
    status: "英文 PRD 定稿 · 已落地",
    casePath: "/portfolio/affiliate-cashback",
    redacted: true,
  },
} satisfies Record<RebellDeepKind, ProjectSummary>;

export const rebellProject = {
  slug: "rebell",
  name: "Rebell Group 海外商户平台总览",
  role: "海外产品经理，独立主导 20+ 模块从需求到上线及 Claude AI 工作流提效",
  status: "已上线 · 持续迭代",
  casePath: "/portfolio/rebell",
  redacted: true,
} satisfies ProjectSummary;

export const projects: ProjectSummary[] = [
  brokerProjects["trade-order"],
  glimmerProject,
  brokerProjects["device-authorization"],
  rebellDeepProjects["kyc-reuse"],
  rebellDeepProjects["affiliate-cashback"],
  rebellProject,
];
