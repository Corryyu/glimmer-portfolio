import { useId, useRef, useState } from "react";
import { checkOrder, receiptDemoScenario, tradeScenarios, type OrderCheck } from "@/lib/brokerTrade";
import { BrokerPhoneHeader, BrokerPrototype, focusBrokerScreen } from "./BrokerPrototype";

type Scenario = (typeof tradeScenarios)[number];
type Receipt = "pending" | "accepted" | "rejected";
type Phase = "draft" | "review" | Receipt;
type OrderLookup = "instructions" | "list" | "still-pending";

interface TradeStart {
  label: string;
  scenario: Scenario;
  phase: "draft" | "pending";
}

const awaitingReceipt: TradeStart = { label: "提交后没结果", scenario: receiptDemoScenario, phase: "pending" };
const starts: TradeStart[] = [awaitingReceipt, ...tradeScenarios.map((scenario): TradeStart => ({
  label: scenario.label, scenario, phase: "draft",
}))];

const receipts = {
  pending: { label: "结果待确认", short: "处理中", list: "未完成 · 处理中", actions: "仅可查看详情", tone: "attention" },
  accepted: { label: "委托已受理", short: "等待成交", list: "未完成 · 挂单", actions: "可查看详情、改单或撤单", tone: "positive" },
  rejected: { label: "委托已拒绝", short: "已拒绝", list: "已完成 · 拒绝", actions: "可查看拒绝原因", tone: "attention" },
} as const;

const phaseNotes = {
  draft: { title: "输入规则跟着标的走", detail: "同样输入 150 股，每手 100 股的标的需要纠错，按股交易的标的可以继续复核。时段与可买上限也在发出委托前校验。" },
  review: { title: "把提交前的决定留给用户", detail: "复核把数量、限价和委托金额放在同一屏。超过现金可买时，单独确认融资和成本。" },
  pending: { title: "先回答用户最担心的问题", detail: "用户想知道刚才那笔有没有发出去。给他查原委托的入口，避免因为结果未知又发出一笔。" },
  accepted: { title: "收到受理之后才开放改撤", detail: "订单移动到挂单组，页面随回执更新可用操作。受理后的委托还在等待成交。" },
  rejected: { title: "收到拒绝后保留原因", detail: "列表记录这笔委托的终态。用户可查看拒绝原因，回到原草稿调整。" },
} satisfies Record<Phase, { title: string; detail: string }>;

const amounts = {
  HKD: new Intl.NumberFormat("zh-CN", { style: "currency", currency: "HKD" }),
  USD: new Intl.NumberFormat("zh-CN", { style: "currency", currency: "USD" }),
};

function orderFeedback(result: OrderCheck, scenario: Scenario) {
  switch (result.status) {
    case "format": return "请输入有效的正整数股数。";
    case "minimum": return `当前数量不足一手。请输入至少 ${scenario.lotSize} 股。`;
    case "lot": return `数量须为 ${scenario.lotSize} 股的整数倍。`;
    case "limit": return `当前账户最多可买 ${scenario.buyLimit} 股。请调整数量。`;
    case "closed": return "当前处于非交易时段，盘中限价委托需等到可交易时再提交。";
    case "ready": return "当前数量可以进入委托复核。";
  }
}

export function BrokerTradeDemo() {
  const [start, setStart] = useState(awaitingReceipt);
  const [quantity, setQuantity] = useState(awaitingReceipt.scenario.startingQuantity);
  const [phase, setPhase] = useState<Phase>(awaitingReceipt.phase);
  const [checked, setChecked] = useState(false);
  const [confirmedMargin, setConfirmedMargin] = useState(false);
  const [lookup, setLookup] = useState<OrderLookup>("instructions");
  const [detailsOpen, setDetailsOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const screenHeading = useRef<HTMLHeadingElement>(null);
  const inputId = useId();
  const feedbackId = useId();
  const { scenario } = start;
  const result = checkOrder(quantity, scenario);
  const receipt = phase === "draft" || phase === "review" ? null : receipts[phase];
  const showOrders = receipt !== null && (phase !== "pending" || lookup !== "instructions");
  const invalid = checked && result.status !== "ready";
  const money = amounts[scenario.currency];
  const price = money.format(scenario.priceMinor / 100);
  const symbol = scenario.market === "港股" ? "港股示例 A" : "美股示例 B";
  const interest = result.status === "ready" ? scenario.exampleInterest?.[result.financingShares] : undefined;
  const notes = phaseNotes[phase];

  function reset(next: TradeStart) {
    setStart(next);
    setQuantity(next.scenario.startingQuantity);
    setChecked(false);
    setConfirmedMargin(false);
    setLookup("instructions");
    setDetailsOpen(false);
    setPhase(next.phase);
  }

  function goTo(next: Phase) {
    setPhase(next);
    focusBrokerScreen(screenHeading.current);
  }

  function editAgain() {
    setChecked(false);
    setConfirmedMargin(false);
    setLookup("instructions");
    setDetailsOpen(false);
    goTo("draft");
  }

  function openOrders() {
    setLookup("list");
    focusBrokerScreen(screenHeading.current);
  }

  function viewDetails(open: boolean) {
    setDetailsOpen(open);
    focusBrokerScreen(screenHeading.current);
  }

  let pageTitle = "买入委托";
  if (phase === "review") pageTitle = "复核委托";
  if (receipt) pageTitle = !showOrders ? "提交结果" : detailsOpen ? "委托详情" : "订单列表";

  return (
    <BrokerPrototype
      variant="trade"
      label="跨市场委托演示"
      controls={(
        <div className="broker-prototype-tabs" role="group" aria-label="选择委托情境">
          {starts.map((item) => (
            <button key={item.phase === "pending" ? "receipt" : item.scenario.id} type="button" aria-pressed={start === item} onClick={() => {
              if (start !== item) reset(item);
            }}>{item.label}</button>
          ))}
        </div>
      )}
      inspector={(
        <>
          <h3 className="broker-inspector-heading">当前委托状态</h3>
          <dl className="broker-inspector-states">
            <div><dt>市场与单位</dt><dd>{scenario.market} · {scenario.lotSize} 股</dd></div>
            <div data-tone={scenario.marketOpen ? "positive" : "attention"}><dt>时段</dt><dd>{scenario.marketOpen ? "可交易" : "非交易时段"}</dd></div>
            <div data-tone={receipt?.tone}><dt>订单去向</dt><dd>{receipt?.list ?? "待提交"}</dd></div>
            {receipt && <div><dt>此状态可做</dt><dd>{receipt.actions}</dd></div>}
          </dl>
          <div className="broker-inspector-note">
            <h4>{notes.title}</h4>
            <p>{notes.detail}</p>
          </div>
          {phase === "pending" && showOrders && (
            <div className="broker-inspector-actions" role="group" aria-label="模拟查单返回结果">
              <p className="broker-inspector-actions-label">模拟查单回执</p>
              <button type="button" className="broker-prototype-tool" onClick={() => {
                setLookup("still-pending");
                focusBrokerScreen(screenHeading.current);
              }}>仍未返回</button>
              <button type="button" className="broker-prototype-tool" onClick={() => goTo("accepted")}>收到受理</button>
              <button type="button" className="broker-prototype-tool" onClick={() => goTo("rejected")}>收到拒绝</button>
            </div>
          )}
          <div className="broker-inspector-actions">
            <button type="button" className="broker-prototype-tool" onClick={() => reset(start)}>重置情境</button>
          </div>
        </>
      )}
    >
      <BrokerPhoneHeader title={pageTitle} context="模拟委托" headingRef={screenHeading} />
      <p className="sr-only" role="status" aria-atomic="true">{receipt?.label ?? pageTitle}</p>

      {phase === "draft" && (
        <form className="broker-phone-form" onSubmit={(event) => {
          event.preventDefault();
          setChecked(true);
          if (result.status === "ready") goTo("review");
        }}>
          <div className="broker-phone-body" data-screen="draft">
            <div className="broker-phone-card" data-tone="featured">
              <p className="broker-phone-eyebrow">{symbol}</p>
              <strong className="broker-phone-value">{price}</strong>
              <p className="broker-phone-copy">参考限价 · {scenario.marketOpen ? "可交易" : "非交易时段"}</p>
            </div>
            <dl className="broker-phone-card broker-phone-rows">
              <div><dt>委托类型</dt><dd>盘中限价</dd></div>
              <div><dt>每手股数</dt><dd>{scenario.lotSize} 股</dd></div>
              <div><dt>现金可买 / 最多可买</dt><dd>{scenario.cashLimit} / {scenario.buyLimit} 股</dd></div>
            </dl>
            <div>
              <label className="broker-phone-eyebrow" htmlFor={inputId}>委托数量</label>
              <div className="broker-phone-order-field" data-invalid={invalid && result.status !== "closed"}>
                <input id={inputId} ref={input} type="text" value={quantity} inputMode="numeric" autoComplete="off"
                  aria-invalid={invalid && result.status !== "closed"} aria-describedby={feedbackId}
                  onChange={(event) => { setQuantity(event.target.value); setChecked(false); }} />
                <span aria-hidden="true">股</span>
              </div>
            </div>
            <div id={feedbackId} role="status" aria-atomic="true">
              {checked && (
                <div className="broker-phone-notice" data-tone={invalid ? "attention" : "positive"}>
                  <p>{orderFeedback(result, scenario)}</p>
                  {result.status === "lot" && (
                    <button type="button" className="broker-phone-inline-action" onClick={() => {
                      setQuantity(String(result.correction));
                      input.current?.focus();
                    }}>改为 {result.correction} 股</button>
                  )}
                </div>
              )}
            </div>
          </div>
          <div className="broker-phone-actions">
            <button type="submit" className="broker-phone-primary">检查委托</button>
          </div>
        </form>
      )}

      {phase === "review" && result.status === "ready" && (
        <>
          <div className="broker-phone-body" data-screen="review">
            <div className="broker-phone-card" data-tone="featured">
              <p className="broker-phone-eyebrow">委托金额（示例）</p>
              <strong className="broker-phone-value">{money.format(result.shares * scenario.priceMinor / 100)}</strong>
              <p className="broker-phone-copy">限价买入 · {symbol}</p>
            </div>
            <dl className="broker-phone-card broker-phone-rows" aria-label="委托复核">
              <div><dt>买入数量</dt><dd>{result.shares} 股</dd></div>
              <div><dt>限价</dt><dd>{price}</dd></div>
            </dl>
            {result.financingShares > 0 && (
              <label className="broker-phone-notice broker-phone-checkbox" data-tone="attention">
                <input type="checkbox" checked={confirmedMargin} onChange={(event) => setConfirmedMargin(event.target.checked)} />
                <span><strong>确认本次使用融资</strong>超过现金可买 {result.financingShares} 股。{interest !== undefined && `模拟预估日息 ${money.format(interest / 100)}。`}</span>
              </label>
            )}
          </div>
          <div className="broker-phone-actions">
            <button type="button" className="broker-phone-primary" disabled={result.financingShares > 0 && !confirmedMargin}
              onClick={() => goTo("pending")}>模拟提交</button>
            <button type="button" className="broker-phone-secondary" onClick={editAgain}>返回编辑</button>
          </div>
        </>
      )}

      {receipt && result.status === "ready" && (
        <>
          <div className="broker-phone-body" data-screen={pageTitle} key={pageTitle}>
            {!showOrders ? (
              <div className="broker-phone-card" role="status">
                <span className="broker-phone-symbol" data-symbol="clock" aria-hidden="true" />
                <h3>{receipt.label}</h3>
                <p className="broker-phone-copy">委托已发出。可在订单列表查询这笔委托的后续状态。</p>
              </div>
            ) : (
              <>
                <div className="broker-phone-order-header">
                  <p className="broker-phone-section-heading">{receipt.list}</p>
                  {!detailsOpen && (
                    <p className="broker-phone-order-counts">
                      {phase === "rejected" ? "已完成 1 笔" : `挂单 ${phase === "accepted" ? "1" : "0"} · 处理中 ${phase === "pending" ? "1" : "0"}`}
                    </p>
                  )}
                </div>
                <ul className="broker-phone-list" aria-label="原委托">
                  <li>
                    <div><strong>{symbol}</strong><small>限价买入 · {result.shares} 股</small></div>
                    <div><strong data-tone={receipt.tone}>{receipt.short}</strong><small>{price}</small></div>
                  </li>
                </ul>
                {lookup === "still-pending" && phase === "pending" && <p className="broker-phone-notice" data-tone="attention" role="status">查询后仍待回执，原委托继续显示为处理中。</p>}
                {detailsOpen && (
                  <dl className="broker-phone-card broker-phone-rows" aria-label="委托详情">
                    <div><dt>委托数量</dt><dd>{result.shares} 股</dd></div>
                    <div><dt>状态</dt><dd>{receipt.short}</dd></div>
                    <div><dt>{phase === "rejected" ? "拒绝原因（示例）" : "当前操作"}</dt><dd>{phase === "rejected" ? "报单条件已变化" : receipt.actions}</dd></div>
                  </dl>
                )}
              </>
            )}
          </div>
          <div className="broker-phone-actions">
            {!showOrders && <button type="button" className="broker-phone-primary" onClick={openOrders}>查看订单列表</button>}
            {showOrders && (detailsOpen ? (
              <button type="button" className="broker-phone-primary" onClick={() => viewDetails(false)}>返回订单列表</button>
            ) : (
              <button type="button" className="broker-phone-primary" onClick={() => viewDetails(true)}>查看委托详情</button>
            ))}
            {phase === "rejected" && <button type="button" className="broker-phone-secondary" onClick={editAgain}>返回编辑</button>}
          </div>
        </>
      )}
    </BrokerPrototype>
  );
}
