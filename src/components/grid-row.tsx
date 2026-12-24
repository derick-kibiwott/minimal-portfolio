// components/grid-row.tsx
import { cn } from "cn";
import type { ReactNode } from "react";

const tick = "color-mix(in oklab, var(--foreground) 18%, transparent)";

const every = (gap: number) =>
  `repeating-linear-gradient(to bottom, ${tick} 0 1px, transparent 1px ${gap}px)`;

/** Short ticks every 8px, long ones every 40px, touching the rail */
const ruler = (side: "left" | "right") => ({
  backgroundImage: `${every(8)}, ${every(40)}`,
  backgroundSize: "6px 100%, 14px 100%",
  backgroundPosition: side,
  backgroundRepeat: "no-repeat",
});

/** Ruler gutter | ruled content column | ruler gutter */
export function GridRow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-[0_minmax(0,1fr)_0] sm:grid-cols-[minmax(2.5rem,3rem)_minmax(0,1fr)_minmax(2.5rem,3rem)]",
        className
      )}
    >
      <div aria-hidden style={ruler("right")} />
      <div className="border-x border-border">{children}</div>
      <div aria-hidden style={ruler("left")} />
    </div>
  );
}
