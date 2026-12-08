import type * as React from "react";

/** Machine-label tag for routes, quantizations, lines, model families. */
export interface TagProps extends Omit<React.HTMLAttributes<HTMLElement>, "style"> {
  children?: React.ReactNode;
  tone?: "default" | "muted" | "red" | "carbon" | "outlineRed";
  size?: "sm" | "md";
  className?: string;
}
export function Tag(props: TagProps): React.JSX.Element;
