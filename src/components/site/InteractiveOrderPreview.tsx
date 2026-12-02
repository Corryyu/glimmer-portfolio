import { useState } from "react";
import { receiptDemoScenario } from "@/lib/brokerTrade";

type ReceiptStage = "waiting" | "accepted";

export function InteractiveOrderPreview() {
  const [stage, setStage] = useState<ReceiptStage>("waiting");
  const isWaiting = stage === "waiting";

  return (
    <figure className="feature-media order-receipt" aria-label="委托回执状态交互示意">
      <figcaption className="order-receipt-head">
        <div className="order-receipt-meta">
          <span className="order-receipt-badge">限价买入</span>
          <span className="order-receipt-market">模拟委托 · {receiptDemoScenario.market}</span>
        </div>
        <div className="order-receipt-quantity-row">
          <p className="order-receipt-quantity">
            <strong>{receiptDemoScenario.startingQuantity}</strong>
            <span>股</span>
          </p>
          <span className="order-receipt-pill" data-stage={stage}>
            <span className="order-receipt-dot" aria-hidden="true" />
            {isWaiting ? "等待交易所回执" : "交易所已受理"}
          </span>
        </div>
        <p className="order-receipt-hint">
          {isWaiting
            ? "点击下方状态卡片，对比「回执未到」与「已受理」的交互防呆设计"
            : "收到受理回执后自动流转为挂单状态，支持改单或撤单操作"}
        </p>
      </figcaption>

      <div className="order-receipt-states" role="tablist" aria-label="切换委托状态预览">
        <button
          type="button"
          role="tab"
          aria-selected={isWaiting}
          className="order-receipt-state order-receipt-state--wait"
          data-active={isWaiting}
          onClick={() => setStage("waiting")}
        >
          <div className="order-receipt-state-top">
            <span className="order-receipt-state-label">
              <span className="state-indicator" aria-hidden="true" />
              01 · 回执未到
            </span>
            <span className="order-receipt-state-tag">防重复下单</span>
          </div>
          <strong>处理中</strong>
          <p>锁定重复提交，引导先查看原委托状态</p>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={!isWaiting}
          className="order-receipt-state order-receipt-state--accepted"
          data-active={!isWaiting}
          onClick={() => setStage("accepted")}
        >
          <div className="order-receipt-state-top">
            <span className="order-receipt-state-label">
              <span className="state-indicator" aria-hidden="true" />
              02 · 收到受理
            </span>
            <span className="order-receipt-state-tag">状态可追踪</span>
          </div>
          <strong>进入挂单</strong>
          <p>回执确认入池，符合条件可即时改撤</p>
        </button>
      </div>
    </figure>
  );
}
