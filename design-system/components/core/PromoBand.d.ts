import type * as React from "react";

/** Full-width promotional band: kicker, heading, short text and actions on a sunken surface. */
export interface PromoBandProps extends Omit<React.HTMLAttributes<HTMLElement>, "style" | "title"> {
  /** Small mono caps line above the heading. */
  kicker?: React.ReactNode;
  /** Heading text; it also names the section. */
  title: React.ReactNode;
  /** Decorative glyph shown in a framed square; hidden from assistive technology. */
  icon?: React.ReactNode;
  /** Links or buttons supplied by the caller. */
  actions?: React.ReactNode;
  /** Heading level of the title, 2 by default. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Short supporting text. */
  children?: React.ReactNode;
  className?: string;
}
export function PromoBand(props: PromoBandProps): React.JSX.Element;
