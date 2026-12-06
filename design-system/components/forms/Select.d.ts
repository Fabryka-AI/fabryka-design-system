/** Native select in Fabryka chassis; caret is a CSS-drawn chevron. */
export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "style"> {
  label?: string;
  options?: Array<string | { value: string; label: string }>;
  hint?: React.ReactNode;
  size?: "sm" | "md" | "lg";
  className?: string;
}
export function Select(props: SelectProps): JSX.Element;
