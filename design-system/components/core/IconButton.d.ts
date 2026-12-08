import type * as React from "react";

/** 1:1 square icon button. Always give it a label — it becomes aria-label. */
export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "style"> {
  /** React node. The CDN-loaded Icon is not shipped. */
  icon: React.ReactNode;
  /** Required: becomes aria-label. */
  label: string;
  /** primary = carbon, accent = furnace red, solid = carbon, secondary = hairline, ghost = bare. */
  variant?: "primary" | "accent" | "solid" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}
export function IconButton(props: IconButtonProps): React.JSX.Element;
