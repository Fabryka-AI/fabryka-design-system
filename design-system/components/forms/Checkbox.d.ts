import type * as React from "react";

/** Square inspection checkbox — red fill, hard square tick. */
export interface CheckboxProps {
  label: React.ReactNode;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  hint?: React.ReactNode;
  className?: string;
}
export function Checkbox(props: CheckboxProps): React.JSX.Element;
