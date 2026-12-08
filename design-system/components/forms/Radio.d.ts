import type * as React from "react";

/** Radio group with square markers (no circles outside status LEDs). */
export interface RadioProps {
  name: string;
  options?: Array<string | { value: string; label: string }>;
  value?: string;
  defaultValue?: string;
  onChange?: (next: string) => void;
  direction?: "row" | "column";
  disabled?: boolean;
  className?: string;
}
export function Radio(props: RadioProps): React.JSX.Element;
