import type * as React from "react";

/** Industrial rocker switch. Square travel, no bounce. */
export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (next: boolean) => void;
  /** Optional legend rendered beside the track. */
  label?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}
export function Switch(props: SwitchProps): React.JSX.Element;
