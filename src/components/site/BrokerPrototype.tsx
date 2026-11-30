import type { ReactNode, Ref } from "react";
import "./brokerPrototype.css";

interface BrokerPrototypeProps {
  variant: "trade" | "access";
  label: string;
  controls: ReactNode;
  inspector: ReactNode;
  children: ReactNode;
}

export function BrokerPrototype({ variant, label, controls, inspector, children }: BrokerPrototypeProps) {
  return (
    <section className={`broker-prototype broker-prototype--${variant}`} aria-label={label}>
      <div className="broker-prototype-toolbar">
        <span className="broker-prototype-toolbar-label">模拟情境</span>
        {controls}
      </div>
      <div className="broker-prototype-grid">
        <div className="broker-prototype-stage">
          <div className="broker-phone">
            <div className="broker-phone-screen">
              <div className="broker-phone-chrome" aria-hidden="true"><span /></div>
              {children}
            </div>
          </div>
        </div>
        <aside className="broker-prototype-inspector" aria-label="产品设计说明">
          {inspector}
        </aside>
      </div>
    </section>
  );
}

export function BrokerPhoneHeader({ title, context, headingRef }: {
  title: string;
  context?: string;
  headingRef: Ref<HTMLHeadingElement>;
}) {
  return (
    <header className="broker-phone-header">
      <span className="broker-phone-brand-mark" aria-hidden="true" />
      <h3 className="broker-phone-app-title" ref={headingRef} tabIndex={-1}>{title}</h3>
      {context && <span className="broker-phone-header-context">{context}</span>}
    </header>
  );
}

export function focusBrokerScreen(heading: HTMLHeadingElement | null) {
  heading?.scrollIntoView({ block: "nearest", inline: "nearest" });
  heading?.focus({ preventScroll: true });
}
