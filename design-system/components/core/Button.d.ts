/** Square mono-caps button. Red = the one action that matters on a page.
 * @startingPoint section="Core" subtitle="Buttons, tags, status, cards" viewport="700x260" */
export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "style"> {
  /** primary = Fabryka red, accent = alias of red, solid = carbon, secondary = hairline, ghost = bare. */
  variant?: "primary" | "accent" | "solid" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  block?: boolean;
  href?: string;
  /** Element or component to render, e.g. a router link. Defaults to "a" when href is set, else "button". */
  as?: React.ElementType;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  children?: React.ReactNode;
}
export function Button(props: ButtonProps): JSX.Element;
