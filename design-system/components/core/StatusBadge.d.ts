import type * as React from "react";

/** Live machine state with an LED dot. The ONLY place signal green is allowed. */
export interface StatusBadgeProps extends Omit<React.HTMLAttributes<HTMLElement>, "style"> {
  state?: "live" | "running" | "pass" | "fail" | "warn" | "queued" | "offline";
  /** Required: rendered as the label. No default. */
  label: string;
  showDot?: boolean;
  className?: string;
}
export function StatusBadge(props: StatusBadgeProps): React.JSX.Element;
