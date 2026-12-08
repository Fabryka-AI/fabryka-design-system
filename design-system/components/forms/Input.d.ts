import type * as React from "react";

/** Mono text field with a caps label above. Values are typed in mono — they are data.
 * @startingPoint section="Core" subtitle="Fields, selects, checks, switches" viewport="700x300" */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "style" | "size" | "prefix"> {
  label?: string;
  hint?: React.ReactNode;
  /** Shows in red and outlines the field. */
  error?: string;
  prefix?: React.ReactNode;
  /** Trailing unit, e.g. "TOK/S". */
  suffix?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}
export function Input(props: InputProps): React.JSX.Element;
