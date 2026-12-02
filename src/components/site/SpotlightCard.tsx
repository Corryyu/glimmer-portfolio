import { useRef, type HTMLAttributes, type MouseEvent, type ReactNode } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: "default" | "finance" | "glimmer";
}

export function SpotlightCard({ children, className = "", tone = "default", onMouseMove, ...rest }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  function handleMouseMove(event: MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      el.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }
    onMouseMove?.(event);
  }

  return (
    <div
      ref={cardRef}
      data-spotlight-tone={tone}
      className={`spotlight-card ${className}`.trim()}
      onMouseMove={handleMouseMove}
      {...rest}
    >
      {children}
    </div>
  );
}
