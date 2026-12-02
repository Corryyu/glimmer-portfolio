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
          <span className="order-receipt-type">限价买入</span>
          <span className="order-receipt-market">模拟委托 · {receiptDemoScenario.market}</span>
        </div>

        <div className="order-receipt-quantity-row">
          <p className="order-receipt-quantity">
            <strong>{receiptDemoScenario.startingQuantity}</strong>
            <span>股</span>
          </p>
          <span className="order-receipt-status" data-stage={stage}>
            <span className="order-receipt-dot" aria-hidden="true" />
            {isWaiting ? "等待交易所回执" : "交易所已受理"}
          </span>
        </div>

        <p className="order-receipt-hint">
          {isWaiting
            ? "点击下方状态，切换对比「回执未到」与「已受理」的防呆流转"
            : "收到受理回执后进入挂单队列，符合条件即可直接改单或撤单"}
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
              回执未到
            </span>
            <span className="order-receipt-state-tag">01</span>
          </div>
          <strong>处理中</strong>
          <p>拦截重复下单，先查刚才那笔原委托</p>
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
              收到受理
            </span>
            <span className="order-receipt-state-tag">02</span>
          </div>
          <strong>进入挂单</strong>
          <p>确认进入委托池，支持即时改单或撤单</p>
        </button>
      </div>
    </figure>
  );
}
