/** Machine-label tag for routes, quantizations, lines, model families. */
export interface TagProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  tone?: "default" | "muted" | "red" | "carbon" | "outlineRed";
  size?: "sm" | "md";
  className?: string;
}
export function Tag(props: TagProps): JSX.Element;
