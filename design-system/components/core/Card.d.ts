import type * as React from "react";

/** Hairline square panel with an optional mono header rail and corner index. */
export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, "style"> {
  /** Left-hand rail label, mono caps. */
  label?: string;
  /** Right-hand rail index, e.g. "004". */
  index?: string;
  tone?: "paper" | "flat" | "carbon" | "red";
  /** Hover state: the card lifts its background. */
  hoverable?: boolean;
  /** Removes the body padding. */
  flush?: boolean;
  children?: React.ReactNode;
  className?: string;
}
export function Card(props: CardProps): React.JSX.Element;
