import { useId, useState, type KeyboardEvent } from "react";

const rebellFlows = [
  { label: "商户入驻", steps: ["资质提交", "合规审核", "合同签署"], detail: "将资质、审核和签约放进同一条可追踪的入驻流程。" },
  { label: "营销运营", steps: ["配置活动", "发券与核销", "效果追踪"], detail: "串起商户自主发券和平台活动，让运营能回看结果。" },
  { label: "风控审计", steps: ["角色授权", "记录操作", "审计回溯"], detail: "明确商户端与后台的权限边界，保留关键操作记录。" },
];

export function RebellPreview() {
  const [active, setActive] = useState(0);
  const id = useId();

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % rebellFlows.length; break;
      case "ArrowLeft": next = (index + rebellFlows.length - 1) % rebellFlows.length; break;
      case "Home": next = 0; break;
      case "End": next = rebellFlows.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <div className="project-preview">
      <div className="preview-tabs" role="tablist" aria-label="商户平台流程预览">
        {rebellFlows.map(({ label }, index) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={(event) => handleTabKeys(event, index)}
          >
            {label}
          </button>
        ))}
      </div>
      {rebellFlows.map(({ label, steps, detail }, index) => (
        <div
          key={label}
          className="preview-stage"
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={index !== active}
        >
          {index === active && (
            <div className="preview-window">
              <div className="preview-window-topline">
                <span className="preview-window-brand">Rebell 商户平台</span>
                <span>脱敏流程示意</span>
              </div>
              <ol className="rebell-flow">
                {steps.map((step) => (
                  <li key={step}>
                    <span className="rebell-flow-node" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="preview-window-copy">{detail}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function AccountAccessPreview() {
  return (
    <div className="project-preview broker-thumbnail" aria-hidden="true">
      <div className="broker-cover-device">
        <div className="broker-cover-device-title"><span />证券解锁</div>
        <div className="broker-cover-device-content">
          <span className="broker-cover-caption">已登录 · 首次查看持仓</span>
          <strong>解锁证券访问</strong>
          <p>解锁后继续查看你的资产。</p>
        </div>
      </div>
      <div className="broker-cover-facts">
        <p>何时需要解锁</p>
        <dl>
          <div><dt>看行情</dt><dd>直接访问</dd></div>
          <div><dt>首次看资产</dt><dd>解锁一次</dd></div>
          <div><dt>接着下单</dt><dd>沿用解锁</dd></div>
        </dl>
      </div>
    </div>
  );
}
