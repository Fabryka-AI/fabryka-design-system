import React from "react";

const TONES = ["default", "muted", "red", "carbon", "outlineRed"];
const SIZES = ["sm", "md"];

/* Machine-label tag: mono, caps, hairline box. Used for routes, quantizations, lines. Styling lives in Tag.css. */
export function Tag({ children, tone = "default", size = "md", className, style, ...rest }) {
  const t = TONES.includes(tone) ? tone : "default";
  const s = SIZES.includes(size) ? size : "md";
  const cls = t === "outlineRed" ? "outline-red" : t;
  const classes = ["sl-tag", `sl-tag--${cls}`, `sl-tag--${s}`];
  if (className) classes.push(className);
  return <span className={classes.join(" ")} {...rest}>{children}</span>;
}
