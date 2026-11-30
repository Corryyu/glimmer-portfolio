type InvalidQuantity =
  | { status: "format" | "minimum" }
  | { status: "lot"; correction: number };

export function checkQuantity(value: string, lotSize: number): InvalidQuantity | { status: "valid"; shares: number } {
  const text = value.normalize("NFKC").trim();
  const shares = Number(text);
  if (!/^\d+$/.test(text) || !Number.isSafeInteger(shares) || shares <= 0) {
    return { status: "format" };
  }
  if (shares < lotSize) return { status: "minimum" };
  if (shares % lotSize !== 0) return { status: "lot", correction: Math.floor(shares / lotSize) * lotSize };
  return { status: "valid", shares };
}

interface TradeScenario {
  id: string;
  label: string;
  market: "港股" | "美股";
  startingQuantity: string;
  lotSize: number;
  cashLimit: number;
  buyLimit: number;
  marketOpen: boolean;
  priceMinor: number;
  currency: "HKD" | "USD";
  exampleInterest?: Readonly<Record<number, number>>;
}

// 标的、时段与可买上限均为演示快照。实际业务的交易权限与试算字段由服务端返回。
export const receiptDemoScenario: TradeScenario = {
  id: "us", label: "美股按股", market: "美股", startingQuantity: "150", lotSize: 1,
  cashLimit: 200, buyLimit: 200, marketOpen: true, priceMinor: 1800, currency: "USD",
};

export const tradeScenarios: readonly [TradeScenario, ...TradeScenario[]] = [
  { id: "hk", label: "港股整手", market: "港股", startingQuantity: "150", lotSize: 100, cashLimit: 300, buyLimit: 300, marketOpen: true, priceMinor: 1250, currency: "HKD" },
  receiptDemoScenario,
  { id: "closed", label: "非交易时段", market: "港股", startingQuantity: "100", lotSize: 100, cashLimit: 300, buyLimit: 300, marketOpen: false, priceMinor: 1250, currency: "HKD" },
  { id: "margin", label: "动用融资", market: "港股", startingQuantity: "200", lotSize: 100, cashLimit: 100, buyLimit: 300, marketOpen: true, priceMinor: 1250, currency: "HKD", exampleInterest: { 100: 25, 200: 50 } },
];

export type OrderCheck = InvalidQuantity
  | { status: "closed" | "limit" }
  | { status: "ready"; shares: number; financingShares: number };

export function checkOrder(value: string, scenario: TradeScenario): OrderCheck {
  const quantity = checkQuantity(value, scenario.lotSize);
  if (quantity.status !== "valid") return quantity;
  if (!scenario.marketOpen) return { status: "closed" };
  if (quantity.shares > scenario.buyLimit) return { status: "limit" };
  return {
    status: "ready",
    shares: quantity.shares,
    financingShares: Math.max(0, quantity.shares - scenario.cashLimit),
  };
}
