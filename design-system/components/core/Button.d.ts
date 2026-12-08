import type * as React from "react";

/** Square button. Red = the one action that matters on a page.
 * @startingPoint section="Core" subtitle="Buttons, tags, status, cards" viewport="700x260" */
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "style"> {
  /** primary and solid = carbon, accent = Fabryka red, secondary = hairline, ghost = bare. */
  variant?: "primary" | "accent" | "solid" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  /** Always renders a native disabled button, including when href or as is supplied. */
  disabled?: boolean;
  block?: boolean;
  href?: string;
  /** Element or component to render, e.g. a router link. Defaults to "a" when href is set, else "button". */
  as?: React.ElementType;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}
export function Button(props: ButtonProps): React.JSX.Element;
