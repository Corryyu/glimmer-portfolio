/** 作品集项目配置——数据驱动，便于后续追加项目。 */
export type BrokerCaseKind = "trade-order" | "device-authorization";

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

export const rebellProject = {
  slug: "rebell",
  name: "Rebell Group 海外商户平台",
  role: "海外产品经理，独立主导 20+ 模块从需求到上线",
  status: "已上线 · 持续迭代",
  casePath: "/portfolio/rebell",
  redacted: true,
} satisfies ProjectSummary;

export const projects: ProjectSummary[] = [
  brokerProjects["trade-order"],
  glimmerProject,
  brokerProjects["device-authorization"],
  rebellProject,
];
