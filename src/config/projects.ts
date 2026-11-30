/** 作品集项目配置——数据驱动，便于后续追加项目。 */
export type BrokerCaseKind = "trade-order" | "device-authorization";
export type ProjectPreviewKind = "glimmer" | "rebell" | BrokerCaseKind;

export const glimmerProfileDecisionId = "profile-decision";

export interface ProjectSummary {
  slug: string;
  name: string;
  tagline: string;
  type: string;
  role: string;
  status: string;
  /** 当前阶段标识：已实现 / 开发中 / 规划中 */
  phase: "live" | "developing" | "planned";
  accent: string;
  casePath: string;
  preview?: ProjectPreviewKind;
  /** Web App 路径；无 demo 时为空字符串，卡片隐藏「体验 Web App」按钮 */
  demoPath?: string;
  /** 标记是否为脱敏化案例（展示「脱敏案例」标签） */
  redacted?: boolean;
}

export const brokerProjects = {
  "trade-order": {
    slug: "trade-order",
    name: "跨市场下单与委托回执",
    tagline: "点了买入却没收到结果。看一笔结果未知的订单如何保留、更新，以及什么时候能改撤。",
    type: "交易体验",
    role: "交易规则、下单交互、委托状态与验收用例",
    status: "PRD 定稿 · 交互原型",
    phase: "developing",
    accent: "#24705E",
    casePath: "/portfolio/trade-order",
    preview: "trade-order",
    redacted: true,
  },
  "device-authorization": {
    slug: "device-authorization",
    name: "券商账户安全与证券解锁",
    tagline: "打开 App 后，哪个动作才需要解锁？体验从查看持仓到下单，看看换机和解锁过期怎样处理。",
    type: "账户安全",
    role: "账户方案、认证流程与交互原型",
    status: "产品方案 · 交互原型",
    phase: "developing",
    accent: "#665198",
    casePath: "/portfolio/device-authorization",
    preview: "device-authorization",
    redacted: true,
  },
} satisfies Record<BrokerCaseKind, ProjectSummary>;

export const projects: ProjectSummary[] = [
  ...Object.values(brokerProjects),
  {
    slug: "glimmer",
    name: "微光 Glimmer",
    tagline: "基于循证心理学理念的情绪自助与自我觉察 iOS App",
    type: "AI 情绪自助与自我觉察 iOS App",
    role: "产品定义、信息架构、交互设计、Prompt 设计、安全策略与开发验证",
    status: "持续开发中",
    phase: "developing",
    accent: "#5B50D6",
    casePath: "/portfolio/glimmer",
    preview: "glimmer",
    demoPath: "/glimmer",
  },
  {
    slug: "rebell",
    name: "Rebell Group 海外商户平台",
    tagline: "面向意大利市场的海外 B2B 商户平台 0→1：入驻、合规、营销、风控一体化",
    type: "海外 B2B 商户平台 / 0→1",
    role: "海外产品经理，独立主导 20+ 模块从需求到上线",
    status: "已上线 · 持续迭代",
    phase: "live",
    accent: "#0F766E",
    casePath: "/portfolio/rebell",
    preview: "rebell",
    demoPath: "",
    redacted: true,
  },
];
