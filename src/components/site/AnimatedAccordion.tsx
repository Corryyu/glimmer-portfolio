import { useId, useState, type ReactNode } from "react";

interface AccordionItemProps {
  title: ReactNode;
  subtitle?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
}

export function AnimatedAccordionItem({ title, subtitle, defaultOpen = false, children }: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const buttonId = useId();

  return (
    <div className="accordion-item" data-open={open}>
      <button
        id={buttonId}
        type="button"
        className="accordion-trigger"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="accordion-trigger-text">
          <span className="accordion-title">{title}</span>
          {subtitle && <span className="accordion-subtitle">{subtitle}</span>}
        </span>
        <span className="disclosure-mark" aria-hidden="true" />
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="accordion-panel"
        aria-hidden={!open}
      >
        <div className="accordion-panel-inner">{children}</div>
      </div>
    </div>
  );
}
