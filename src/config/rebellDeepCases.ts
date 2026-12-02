/** Rebell 海外平台深度专题案例（基于英文 PRD 脱敏提炼）
 *  不包含内部需求编号、同事姓名、第三方具体供应商名称或未公开业务数据。
 */
export type RebellDeepKind = "kyc-reuse" | "affiliate-cashback";

export interface RebellDeepCaseData {
  title: string;
  description: string;
  ownership: string;
  facts: string[];
  tone?: "finance";
  note: string;
  summary: string;
  highlights: { label: string; value: string; detail: string }[];
  flow: { step: string; title: string; detail: string }[];
  rules: { label: string; detail: string }[];
  decisions: { question: string; choice: string; reason: string; tradeoff: string }[];
}

export const rebellDeepCases: Record<RebellDeepKind, RebellDeepCaseData> = {
  "kyc-reuse": {
    title: "KYB 商户入驻中的 KYC 复用与合规编排",
    description:
      "商户授权签约人（AR）在 KYB 入驻时必须通过 AML/KYC 合规核验。如果他已经是平台 C 端已认证用户，如何在满足反洗钱法规与 10 年留痕要求的前提下，避免重复拍照活体、实现安全复用？",
    ownership: "端到端英文 PRD、身份匹配与风控状态机、跨端 OTP 授权交互、异常兜底与 10 年审计事件定义",
    facts: ["海外金融合规", "英文 PRD 定稿", "已上线 · 脱敏案例"],
    tone: "finance",
    note: "本案例基于实际英文 PRD 脱敏整理，已隐藏内部需求编号与具体外部合规服务商名称。",
    summary:
      "在意大利本地商户入驻（KYB）流程中，只有代表企业签约的授权代表（Authorized Representative）需要完成完整 KYC，而最终受益人（UBO，持股 >25%）只需采集信息并上传证件。我将身份核验拆为「C 端复用匹配」与「完整 KYC 编排」两条路径，在合规零妥协的前提下大幅降低商户入驻流失。",
    highlights: [
      {
        label: "分层有效期门禁",
        value: "1 / 3 / 4 / 5 年",
        detail: "按客户风险等级（高 / 中高 / 中低 / 低）动态判定既有 Full KYC 是否仍有效，过期自动触发重验。",
      },
      {
        label: "前置快速失败（Fail-Fast）",
        value: "证件过期拦截 × 3",
        detail: "OCR 提取后先校验有效期再进入昂贵的 3D 活体与证件防伪并行检测，减少无效调用与用户等待。",
      },
      {
        label: "合规审计与留存",
        value: "10 年不可变日志",
        detail: "证件、活体、问卷快照与人工复核决策全部归档至自有安全库（Append-only），突破外部机构 3 年留存限制。",
      },
    ],
    flow: [
      {
        step: "01",
        title: "身份查找与姓名一致性校验",
        detail: "优先用入驻手机号匹配 C 端库；未命中时允许用户输入已有 C 端手机号（最多 3 次），命中后校验标准化姓名是否一致。",
      },
      {
        step: "02",
        title: "账户状态与风险有效期门禁",
        detail: "若 C 端账号处于冻结/受限状态，立即终止自动复用并转入人工复核（72 小时 SLA）；正常账号则校验是否为未过期的 Full KYC。",
      },
      {
        step: "03",
        title: "跨端 6 位 OTP 复用授权",
        detail: "向用户 C 端 App 推送授权确认并生成 6 位 OTP；商户端支持粘贴自动提交、3 次试错与 60 秒重发冷却。设备不可用或失败时平滑降级到完整 KYC。",
      },
      {
        step: "04",
        title: "完整 KYC 编排与并行 AML 筛查",
        detail: "居住地址（含地图自动补全与降级手填）→ 证件 OCR 过期拦截 + 活体/防伪双轨并行 → 意大利税号（Codice Fiscale）本地+外部双重校验 → 后台异步 AML 筛查与可配置合规问卷并行。",
      },
      {
        step: "05",
        title: "聚合决策与非阻断复核体验",
        detail: "当证件核验返回 Consider 等非明确通过状态时，不中途打断用户，继续收集完税号与问卷后统一路由至合规后台 72 小时人工队列；中途退出按页面持久化进度，重进断点续传。",
      },
    ],
    rules: [
      {
        label: "角色边界区分",
        detail: "发起人（如行政助理）负责填报和推进；仅授权签约人（AR）做主动 Full KYC；持股 >25% 的 UBO 仅做被动信息采集与证件上传。",
      },
      {
        label: "断点续传与会话恢复",
        detail: "每完成一个独立步骤（地址、税号、每页 AML 问卷）即持久化；仅当在第三方活体 SDK 内部中途退出时，重进需从 IDV 宿主页重新发起该步。",
      },
      {
        label: "全链路审计事件",
        detail: "定义 KYC_STARTED、PROVIDER_RESULT、AML_SCREENING、RISK_LEVEL_UPDATED、ROUTED_TO_MANUAL_REVIEW 与 MANUAL_DECISION 等事件，关联 KYB/AR/KYC 三重 ID。",
      },
    ],
    decisions: [
      {
        question: "为什么不直接免密复用既有 C 端 KYC，而要增加跨端 OTP 授权？",
        choice: "命中有效 Full KYC 后，强制通过 C 端 App 弹窗 + 6 位 OTP 完成显式授权；无法完成则降级走完整 KYC。",
        reason: "商户入驻常由助理代发起或使用办公手机号，单凭手机号+姓名自动复用存在身份冒用风险；显式 OTP 既证明本人意愿，又留下可审计授权凭证。",
        tradeoff: "增加了一次跨端切屏操作；若用户手边没有 C 端设备，需降级重走完整 KYC。",
      },
      {
        question: "为什么证件审核返回「待复核（Consider）」时不立刻报错中止？",
        choice: "后端立刻暂停自动通过逻辑，但前端继续引导用户填完税号与 AML 问卷，最后统一进入「审核中（72h SLA）」。",
        reason: "如果中途阻断，合规团队审核时仍缺少税号与资金来源问卷，会导致二次打回让用户重新登录补件，极大拉长入驻周期。",
        tradeoff: "用户多填了几步表单才得知需人工复核，需要通过清晰的预期文案管理心理落差。",
      },
      {
        question: "为什么要在自有环境归档 10 年，而不是直接依赖外部 IDV 服务商？",
        choice: "将证件影像、OCR 结构化字段、问卷快照与审计日志统一落库至平台自有加密存储。",
        reason: "外部 IDV 服务商默认仅留存 3 年，无法满足欧洲反洗钱法规 10 年审计追溯要求，且后续跨渠道 KYC 复用需要自有底库支撑。",
        tradeoff: "增加了自有加密存储、权限隔离与数据合规治理的研发成本。",
      },
    ],
  },

  "affiliate-cashback": {
    title: "海外联盟优惠聚合与分层返现闭环",
    description:
      "从 0 到 1 接入外部联盟营销网络，打通「后台选品与分佣配置 → C 端领券跳转追踪 → 交易回调对账 → 按 KYC 等级分层发放返现」完整商业闭环，同时兼顾 C 端活跃增长与反洗钱合规。",
    ownership: "端到端商业链路与英文 PRD、后台分佣与内容清洗配置、C 端优惠中心与奖励追踪、KYC 分层资金结算方案",
    facts: ["海外商业化与增长", "资金与合规闭环", "脱敏案例"],
    note: "本案例基于实际英文 PRD 脱敏整理，已隐藏内部需求编号、外部联盟平台及清算通道具体名称。",
    summary:
      "为提升意大利 C 端消费 App 的日常打开频次并开辟联盟佣金新收入流，我设计了外部联盟优惠聚合体系。核心难点不在展示优惠券，而在三件事：如何把粗糙的外部原始数据源清洗为品牌级体验、如何在 30–90 天退货期内透明追踪返现状态，以及如何根据用户 KYC 等级隔离返现资金的提现权限。",
    highlights: [
      {
        label: "灵活分佣策略（BO）",
        value: "全局默认 + 品牌覆盖",
        detail: "支持全局默认分佣比（如 70% 给用户 / 30% 平台留存），同时支持对重点大牌单独配置更高返现比例（如 85% / 15%）。",
      },
      {
        label: "KYC 分层资金路由",
        value: "闭环抵扣 vs 开放提现",
        detail: "Light KYC 用户仅能获得平台内闭环消费金（设月度上限防洗钱并促升级）；Full KYC 用户可提现至银行账户或 P2P 转账。",
      },
      {
        label: "全链路归因与对账",
        value: "clickref + Webhook",
        detail: "点击时动态生成唯一用户追踪令牌拼入跳转链，通过交易回调自动关联用户奖励卡片并同步待确认/已入账/失效原因。",
      },
    ],
    flow: [
      {
        step: "01",
        title: "后台选品清洗与分佣配置（BO）",
        detail: "定时拉取区域（意大利）有效且已签约品牌的优惠数据；运营可在后台覆盖原始标题、文案、品牌头图，手动隐藏低质优惠或置顶主推品牌，并配置全局/单品牌分佣比。",
      },
      {
        step: "02",
        title: "C 端发现、一键复制与追踪跳转",
        detail: "用户浏览优惠中心与详情页（支持优惠码一键复制、收藏与关注品牌状态流转）；点击「前往官网」时后端生成唯一 clickref 令牌，经 App 内置浏览器带参跳转至商户站。",
      },
      {
        step: "03",
        title: "交易回调与退货期状态透明化",
        detail: "用户完成下单后，外部联盟 Webhook 推送交易事件并匹配 clickref；「我的奖励」卡片实时更新为 Pending（明确提示最长 90 天商户确认期），若退单或取消则流转为 Failed 并透出具体拒付原因。",
      },
      {
        step: "04",
        title: "备付金池与 KYC 分层入账",
        detail: "外部佣金结算至企业账户并充值到清算运营钱包（保证足够 Float 备付金）；交易确认后按配置比例计算返现，自动划转至用户钱包并推送入账通知。",
      },
    ],
    rules: [
      {
        label: "Light KYC 闭环限制",
        detail: "仅完成手机/邮箱验证的用户存在洗钱套现风险：返现入账为内部抵扣金，不可提现至 SEPA/IBAN 外部银行账户，仅可抵扣平台订阅或服务费，并设月度余额上限（如 €150/月）引导升级 Full KYC。",
      },
      {
        label: "Full KYC 开放权益",
        detail: "完成证件与活体认证的用户获得开放现金权益：返现入账后支持外部银行提现与站内 P2P 转账，不设额外返现上限（仅受标准 AML 限额约束）。",
      },
      {
        label: "社交裂变归因保护",
        detail: "设计系统原生分享富文本包（标题 + 优惠文案 + 追踪链接），强制携带平台 Publisher ID 与广告主 ID，确保好友点击成交的佣金同样归属平台。",
      },
    ],
    decisions: [
      {
        question: "为什么不直接透传外部联盟 API 的原始优惠列表？",
        choice: "在后台（BO）增加「内容覆盖（Override）+ 可见性开关 + Featured 置顶」清洗层。",
        reason: "外部联盟接口返回的标题格式杂乱、图片质量参差不齐，直接展示会拉低金融消费 App 的品牌质感，且运营无法灵活运营重点合作大牌。",
        tradeoff: "增加了后台运营工具开发量与人工审核成本，但换来了一致的 C 端视觉品质与可控的商业变现位。",
      },
      {
        question: "为什么按 Light / Full KYC 拆分返现的使用与提现权限？",
        choice: "Light KYC 走「闭环站内抵扣 + 余额封顶」，Full KYC 走「开放现金可提现」。",
        reason: "欧洲金融合规严禁未经完整身份核验的账户进行资金提现；同时用「先领返现、升级 Full KYC 解锁提现」的机制，自然拉动 C 端用户完成高门槛实名认证。",
        tradeoff: "需要与清算团队对齐双轨钱包账务模型，并在 UI 上清晰解释两种钱包权益差异。",
      },
      {
        question: "面对 30–90 天的漫长退货确认期，如何降低用户对「返现不到账」的投诉？",
        choice: "设计独立「我的奖励」三态卡片（Pending / Completed / Failed），明确展示预计入账时间与外部拒付原因。",
        reason: "联盟返现天然存在跨月结算与退单撤回，黑盒等待会引发大量客服工单；把状态机和拒付原因直接透明化，能显著提升用户信任感。",
        tradeoff: "退单被拒时的负面反馈会直接暴露给用户，需要温和清晰的解释文案。",
      },
    ],
  },
};
