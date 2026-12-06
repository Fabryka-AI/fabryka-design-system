/** Numbered tab rail (01 / 02 / 03) with a red active underline. */
export interface TabsProps {
  tabs?: Array<string | { value: string; label: string }>;
  value?: string;
  defaultValue?: string;
  onChange?: (next: string) => void;
  /** Prefix each tab with a two-digit index. Default true. */
  numbered?: boolean;
  className?: string;
}
export function Tabs(props: TabsProps): JSX.Element;
