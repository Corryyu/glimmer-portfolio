import { useState } from "react";

type AccountState = "normal" | "restricted";
type RiskTier = "high" | "medium-high" | "medium-low" | "low";

const expiryYears: Record<RiskTier, { label: string; years: number }> = {
  high: { label: "高风险（1 年有效）", years: 1 },
  "medium-high": { label: "中高风险（3 年有效）", years: 3 },
  "medium-low": { label: "中低风险（4 年有效）", years: 4 },
  low: { label: "低风险（5 年有效）", years: 5 },
};

export function KycReuseDemo() {
  const [accountState, setAccountState] = useState<AccountState>("normal");
  const [riskTier, setRiskTier] = useState<RiskTier>("medium-high");
  const [yearsAgo, setYearsAgo] = useState<number>(2);
  const [otpAvailable, setOtpAvailable] = useState<boolean>(true);

  const limit = expiryYears[riskTier].years;
  const expired = yearsAgo >= limit;

  let outcome: {
    tone: "reuse" | "full" | "review";
    badge: string;
    title: string;
    detail: string;
  };

  if (accountState === "restricted") {
    outcome = {
      tone: "review",
      badge: "终止自动复用 · 72h SLA",
      title: "路由至合规人工复核队列",
      detail: "检测到该授权代表（AR）的 C 端账户处于受限/冻结状态，自动复用立即阻断，转交合规后台人工审查，72 小时内未解冻则流转为验证失败。",
    };
  } else if (expired) {
    outcome = {
      tone: "full",
      badge: `原 KYC 已过期（${yearsAgo} 年 ≥ ${limit} 年）`,
      title: "降级启动完整 Full KYC 编排",
      detail: "该风险等级下的既有 Full KYC 已超过合规有效期，系统不触发 OTP 复用，直接引导完成地址、证件 OCR（含过期拦截）、3D 活体、税号与 AML 核验。",
    };
  } else if (!otpAvailable) {
    outcome = {
      tone: "full",
      badge: "OTP 授权未完成",
      title: "平滑降级为完整 Full KYC",
      detail: "用户手边无 C 端设备或 6 位 OTP 校验超限/超时，系统拒绝免密复用，自动无缝回退至完整 KYC 流程，确保合规无漏洞。",
    };
  } else {
    outcome = {
      tone: "reuse",
      badge: `有效期内（${yearsAgo} 年 < ${limit} 年）`,
      title: "触发 C 端 App 6 位 OTP 授权复用",
      detail: "手机号与姓名一致、账号正常且 KYC 未过期：向 C 端推送授权码，用户输入 6 位 OTP 自动提交后免重复拍证件活体，并写入 10 年审计日志。",
    };
  }

  return (
    <section className="kyc-demo" aria-label="KYB 中 KYC 复用决策模拟器">
      <div className="kyc-demo-header">
        <div>
          <p className="kyc-demo-eyebrow">交互规则模拟器 · KYB → KYC 路由决策</p>
          <p className="kyc-demo-sub">切换授权代表（AR）的 C 端账号状态、风险等级与上次认证时间，观察系统如何平衡体验与反洗钱合规。</p>
        </div>
      </div>

      <div className="kyc-demo-grid">
        <div className="kyc-demo-controls">
          <div className="kyc-control-group">
            <span className="kyc-control-label">C 端账户状态</span>
            <div className="kyc-segmented" role="group" aria-label="选择 C 端账户状态">
              <button
                type="button"
                data-active={accountState === "normal"}
                onClick={() => setAccountState("normal")}
              >
                正常（Normal）
              </button>
              <button
                type="button"
                data-active={accountState === "restricted"}
                onClick={() => setAccountState("restricted")}
              >
                受限 / 冻结
              </button>
            </div>
          </div>

          <div className="kyc-control-group">
            <span className="kyc-control-label">风险等级与有效期</span>
            <div className="kyc-segmented kyc-segmented--wrap" role="group" aria-label="选择客户风险等级">
              {(Object.keys(expiryYears) as RiskTier[]).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  data-active={riskTier === tier}
                  onClick={() => setRiskTier(tier)}
                >
                  {expiryYears[tier].label}
                </button>
              ))}
            </div>
          </div>

          <div className="kyc-control-group">
            <span className="kyc-control-label">上次 Full KYC 距今：{yearsAgo} 年</span>
            <div className="kyc-segmented" role="group" aria-label="选择上次认证距今时间">
              {[0.5, 2, 3.5, 5].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  data-active={yearsAgo === yr}
                  onClick={() => setYearsAgo(yr)}
                >
                  {yr} 年
                </button>
              ))}
            </div>
          </div>

          <div className="kyc-control-group">
            <span className="kyc-control-label">C 端设备与 6 位 OTP 授权</span>
            <div className="kyc-segmented" role="group" aria-label="选择 OTP 授权状态">
              <button
                type="button"
                data-active={otpAvailable}
                onClick={() => setOtpAvailable(true)}
              >
                可完成 OTP 授权
              </button>
              <button
                type="button"
                data-active={!otpAvailable}
                onClick={() => setOtpAvailable(false)}
              >
                设备不可用 / 超时
              </button>
            </div>
          </div>
        </div>

        <div className="kyc-demo-result" data-outcome={outcome.tone} role="status">
          <span className="kyc-outcome-badge">{outcome.badge}</span>
          <h3>{outcome.title}</h3>
          <p>{outcome.detail}</p>
        </div>
      </div>
    </section>
  );
}
