import { useRef, useState, type ReactNode } from "react";
import { BrokerPhoneHeader, BrokerPrototype, focusBrokerScreen } from "./BrokerPrototype";

type Intent = "assets" | "order";
type SecuritiesAccess = "locked" | "unlocked" | "expired";
type Screen =
  | { kind: "app" | "market" | "device" | "old-device" | "identity" }
  | { kind: "unlock" | "destination"; intent: Intent };

interface Session {
  appLoggedIn: boolean;
  deviceTrusted: boolean;
  securities: SecuritiesAccess;
  screen: Screen;
}

interface Action {
  label: string;
  run: () => void;
}

interface Panel {
  view: "sign-in" | "home" | "market" | "device" | "old-device" | "identity" | "unlock" | Intent;
  title: string;
  context: string;
  body: ReactNode;
  note: { title: string; detail: string };
  actions: [Action, ...Action[]];
}

interface PhoneRow {
  label: string;
  detail?: string;
  value: string;
  change?: string;
  tone?: "positive" | "attention";
}

const appScreen = { kind: "app" } as const;
const presets = [
  { label: "看持仓再下单", session: { appLoggedIn: true, deviceTrusted: true, securities: "locked", screen: { kind: "unlock", intent: "assets" } } },
  { label: "换新手机", session: { appLoggedIn: false, deviceTrusted: false, securities: "locked", screen: appScreen } },
  { label: "解锁已过期", session: { appLoggedIn: true, deviceTrusted: true, securities: "expired", screen: appScreen } },
] as const;

type Preset = (typeof presets)[number];

const intentLabels = { assets: "查看资产", order: "进入下单" };
const accessLabels = { locked: "待解锁", unlocked: "已解锁", expired: "已过期" };

const watchlist: readonly PhoneRow[] = [
  { label: "海湾科技", detail: "SIM01", value: "12.50", change: "+1.08%", tone: "positive" },
  { label: "青屿能源", detail: "SIM02", value: "32.60", change: "−0.32%", tone: "attention" },
  { label: "北岸制造", detail: "SIM03", value: "18.60", change: "+0.54%", tone: "positive" },
];

const positions: readonly PhoneRow[] = [
  { label: "海湾科技", detail: "2,000 股", value: "25,000.00" },
  { label: "青屿能源", detail: "1,500 股", value: "48,900.00" },
];

const orderPreview: readonly PhoneRow[] = [
  { label: "委托类型", value: "限价买入" },
  { label: "委托价格", value: "HK$ 12.50" },
  { label: "委托数量", value: "100 股" },
  { label: "预估金额", value: "HK$ 1,250.00" },
];

const indexTrend = [31, 38, 35, 48, 46, 57, 53, 60, 56, 68, 63, 76, 73, 82, 78, 87, 83, 91];

const homeNotes = {
  locked: {
    title: "原设备只需解锁证券访问",
    detail: "原设备已经确认，可以直接解锁。资产和下单共用这次解锁。",
  },
  expired: {
    title: "过期后只需重新解锁证券",
    detail: "行情继续可用。两条证券入口会要求重新解锁，完成后回到用户刚才选择的页面。",
  },
};

function PhoneList({ rows }: { rows: readonly PhoneRow[] }) {
  return (
    <ul className="broker-phone-list">
      {rows.map((row) => (
        <li key={row.label}>
          <div><strong>{row.label}</strong>{row.detail && <small>{row.detail}</small>}</div>
          <div><strong>{row.value}</strong>{row.change && <small data-tone={row.tone}>{row.change}</small>}</div>
        </li>
      ))}
    </ul>
  );
}

function MarketSummary() {
  return (
    <div className="broker-phone-card" data-kind="summary">
      <p className="broker-phone-eyebrow">港股模拟指数</p>
      <p className="broker-phone-value">20,438.26</p>
      <p className="broker-phone-notice" data-tone="positive">+146.12（+0.72%）</p>
      <div className="broker-phone-trend" aria-hidden="true">
        {indexTrend.map((point, index) => <span key={index} style={{ height: `${point}%` }} />)}
      </div>
    </div>
  );
}

function SecurityCard({ symbol, eyebrow, headline, detail }: {
  symbol: "key" | "device" | "identity" | "lock";
  eyebrow: string;
  headline: string;
  detail: string;
}) {
  return (
    <div className="broker-phone-card" data-kind="security">
      <span className="broker-phone-symbol" data-symbol={symbol} aria-hidden="true" />
      <p className="broker-phone-eyebrow">{eyebrow}</p>
      <p className="broker-phone-value">{headline}</p>
      <p className="broker-phone-notice">{detail}</p>
    </div>
  );
}

function AssetsPreview() {
  return (
    <>
      <div className="broker-phone-card" data-kind="summary">
        <p className="broker-phone-eyebrow">总资产 · 模拟</p>
        <p className="broker-phone-value">HK$ 90,000.00</p>
        <p className="broker-phone-notice">可用现金 HK$ 16,100.00</p>
      </div>
      <div className="broker-phone-card">
        <p className="broker-phone-eyebrow">持仓市值 · 港元</p>
        <PhoneList rows={positions} />
      </div>
    </>
  );
}

function OrderPreview() {
  return (
    <div className="broker-phone-card" data-kind="order">
      <p className="broker-phone-eyebrow">模拟买入 · 港股</p>
      <p className="broker-phone-value">海湾科技</p>
      <PhoneList rows={orderPreview} />
    </div>
  );
}

export function AccountAccessDemo() {
  const [preset, setPreset] = useState<Preset>(presets[0]);
  const [session, setSession] = useState<Session>(presets[0].session);
  const screenHeading = useRef<HTMLHeadingElement>(null);
  const { appLoggedIn, deviceTrusted, securities, screen } = session;

  function selectPreset(next: Preset) {
    if (next === preset) return;
    setPreset(next);
    setSession(next.session);
  }

  function show(next: Screen) {
    setSession((current) => ({ ...current, screen: next }));
  }

  function enter(intent: Intent) {
    setSession((current) => {
      if (!current.deviceTrusted) return { ...current, screen: { kind: "device" } };
      const kind = current.securities === "unlocked" ? "destination" : "unlock";
      return { ...current, screen: { kind, intent } };
    });
  }

  function confirmDevice() {
    setSession((current) => ({ ...current, deviceTrusted: true, screen: appScreen }));
  }

  function unlock(intent: Intent) {
    setSession((current) => ({ ...current, securities: "unlocked", screen: { kind: "destination", intent } }));
  }

  function expire() {
    setSession((current) => ({ ...current, securities: "expired", screen: appScreen }));
  }

  function cancelVerification() {
    setSession((current) => ({
      ...current,
      appLoggedIn: current.screen.kind === "unlock" && current.appLoggedIn,
      screen: appScreen,
    }));
  }

  function runAction(run: () => void) {
    run();
    focusBrokerScreen(screenHeading.current);
  }

  function getPanel(): Panel {
    switch (screen.kind) {
      case "app": {
        const marketAction = { label: "查看行情", run: () => show({ kind: "market" }) };
        if (!appLoggedIn) {
          return {
            view: "sign-in",
            title: "账户登录",
            context: "模拟账户",
            body: <SecurityCard symbol="key" eyebrow="通行密钥已就绪" headline="欢迎登录" detail="已同步到这台手机。请确认是你本人操作。" />,
            note: {
              title: "什么时候需要确认新设备",
              detail: "登录先确认是谁在使用 App。新手机还需要独立确认设备。只想看公开行情时，可以从登录页直接进入。",
            },
            actions: [
              { label: "使用通行密钥登录", run: () => setSession((current) => ({ ...current, appLoggedIn: true, screen: { kind: "device" } })) },
              marketAction,
            ],
          };
        }

        const expired = securities === "expired";
        return {
          view: "home",
          title: "首页",
          context: "模拟账户",
          body: (
            <>
              <MarketSummary />
              {expired && <p className="broker-phone-notice" data-tone="attention">证券访问已过期，进入资产或下单前需要重新解锁。</p>}
              <p className="broker-phone-section-heading">自选行情 · 模拟</p>
              <PhoneList rows={watchlist.slice(0, 2)} />
            </>
          ),
          note: expired ? homeNotes.expired : homeNotes.locked,
          actions: [
            { label: "查看资产", run: () => enter("assets") },
            { label: "进入下单", run: () => enter("order") },
            marketAction,
          ],
        };
      }
      case "market":
        return {
          view: "market",
          title: "行情",
          context: "模拟行情",
          body: (
            <>
              <MarketSummary />
              <div className="broker-phone-card">
                <p className="broker-phone-eyebrow">关注列表 · 港元</p>
                <PhoneList rows={watchlist} />
              </div>
            </>
          ),
          note: {
            title: "行情是公开信息",
            detail: "登录前可以查看行情。用户第一次点击资产或下单入口时，需要解锁证券访问。",
          },
          actions: [{ label: "返回 App", run: () => show(appScreen) }],
        };
      case "device": {
        return {
          view: "device",
          title: "确认新设备",
          context: "账户安全",
          body: <SecurityCard symbol="device" eyebrow="首次在这台手机登录" headline="确认这台手机" detail="请选择验证方式。确认通过后即可返回 App。" />,
          note: {
            title: "账号身份和手机各确认一次",
            detail: "通行密钥可以同步到新手机。完成登录身份验证后，再确认这台手机是否得到信任。",
          },
          actions: [
            { label: "用旧设备确认", run: () => show({ kind: "old-device" }) },
            { label: "旧设备不可用", run: () => show({ kind: "identity" }) },
          ],
        };
      }
      case "old-device": {
        return {
          view: "old-device",
          title: "旧设备确认",
          context: "账户安全",
          body: <SecurityCard symbol="device" eyebrow="验证请求" headline="请查看原设备" detail="在原设备上确认这台新手机是你本人正在使用的设备。" />,
          note: {
            title: "在原设备上确认换机",
            detail: "原设备已经验证过。确认换机成功后，继续在新设备上使用 App。",
          },
          actions: [
            { label: "完成旧设备确认", run: confirmDevice },
            { label: "旧设备不可用", run: () => show({ kind: "identity" }) },
          ],
        };
      }
      case "identity": {
        return {
          view: "identity",
          title: "身份核验",
          context: "设备确认",
          body: <SecurityCard symbol="identity" eyebrow="原设备不可用" headline="请核验你的身份" detail="身份核验完成后，这台手机即可继续使用 App。" />,
          note: {
            title: "找不到旧设备也能继续确认",
            detail: "用户仍可以通过身份核验完成换机。取消后回到登录页，可以再次尝试或先查看行情。",
          },
          actions: [{ label: "完成身份核验", run: confirmDevice }],
        };
      }
      case "unlock": {
        const intent = screen.intent;
        return {
          view: "unlock",
          title: "证券解锁",
          context: "模拟账户",
          body: <SecurityCard symbol="lock" eyebrow={securities === "expired" ? "证券访问已过期" : "首次进入证券账户"} headline="解锁证券访问" detail={`解锁后将继续${intentLabels[intent]}。`} />,
          note: {
            title: "一次解锁覆盖两条入口",
            detail: "解锁完成后进入原先选择的页面。访问有效期间，可以直接在资产和下单入口间切换。",
          },
          actions: [{ label: `解锁并${intentLabels[intent]}`, run: () => unlock(intent) }],
        };
      }
      case "destination": {
        const viewingAssets = screen.intent === "assets";
        const next = viewingAssets ? "order" : "assets";
        return {
          view: screen.intent,
          title: viewingAssets ? "资产" : "下单预览",
          context: "模拟账户",
          body: viewingAssets ? <AssetsPreview /> : <OrderPreview />,
          note: {
            title: "两个入口使用当前的证券解锁",
            detail: "可直接切换到另一入口。点击模拟访问过期，可以观察重新解锁时保留的 App 登录和设备信任。",
          },
          actions: [{ label: intentLabels[next], run: () => enter(next) }],
        };
      }
    }
  }

  const { view, title, context, body, note, actions: [primary, ...secondary] } = getPanel();
  const canCancel = screen.kind !== "app" && screen.kind !== "market" && screen.kind !== "destination";
  const loginStatus = appLoggedIn ? deviceTrusted ? "已登录" : "身份已核验" : "未登录";
  const deviceStatus = deviceTrusted ? "已信任" : "未确认";
  const securitiesStatus = accessLabels[securities];

  return (
    <BrokerPrototype
      variant="access"
      label="换机登录与证券访问演示"
      controls={
        <div className="broker-prototype-tabs" role="group" aria-label="选择起始情境">
          {presets.map((option) => (
            <button key={option.label} type="button" aria-pressed={option === preset} onClick={() => selectPreset(option)}>
              {option.label}
            </button>
          ))}
        </div>
      }
      inspector={
        <>
          <h3 className="broker-inspector-heading">当前访问状态</h3>
          <dl className="broker-inspector-states">
            <div data-tone={appLoggedIn ? "positive" : undefined}><dt>App 登录</dt><dd>{loginStatus}</dd></div>
            <div data-tone={deviceTrusted ? "positive" : "attention"}><dt>设备</dt><dd>{deviceStatus}</dd></div>
            <div data-tone={securities === "unlocked" ? "positive" : securities === "expired" ? "attention" : undefined}>
              <dt>证券访问</dt><dd>{securitiesStatus}</dd>
            </div>
          </dl>
          <div className="broker-inspector-note">
            <h4>{note.title}</h4>
            <p>{note.detail}</p>
          </div>
          <div className="broker-inspector-actions">
            {securities === "unlocked" && (
              <button type="button" className="broker-prototype-tool" onClick={() => runAction(expire)}>模拟访问过期</button>
            )}
            <button type="button" className="broker-prototype-tool" onClick={() => setSession(preset.session)}>重置</button>
          </div>
        </>
      }
    >
      <BrokerPhoneHeader title={title} context={context} headingRef={screenHeading} />
      <div className="broker-phone-body" data-screen={view} key={view}>
        {body}
      </div>
      <p className="sr-only" role="status" aria-atomic="true">
        {title}。App {loginStatus}。设备{deviceStatus}。证券访问{securitiesStatus}。
      </p>
      <div className="broker-phone-actions">
        <button type="button" className="broker-phone-primary" onClick={() => runAction(primary.run)}>
          {primary.label}
        </button>
        {secondary.map((action) => (
          <button key={action.label} type="button" className="broker-phone-secondary" onClick={() => runAction(action.run)}>
            {action.label}
          </button>
        ))}
        {canCancel && (
          <button type="button" className="broker-phone-secondary" onClick={() => runAction(cancelVerification)}>取消</button>
        )}
      </div>
    </BrokerPrototype>
  );
}
