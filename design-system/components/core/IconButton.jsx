import React from "react";

const VARIANTS = ["primary", "accent", "solid", "secondary", "ghost"];
const SIZES = ["sm", "md", "lg"];

/* Square icon button. Same chassis as Button, 1:1 footprint. Styling lives in IconButton.css. */
export function IconButton({ icon, label, variant = "secondary", size = "md", className, disabled, style, ...rest }) {
  if (typeof icon === "string") throw new Error("IconButton: icon must be a React node; the CDN-loaded Icon is not shipped");
  const v = VARIANTS.includes(variant) ? variant : "secondary";
  const s = SIZES.includes(size) ? size : "md";
  const classes = ["sl-icon-button", `sl-icon-button--${v}`, `sl-icon-button--${s}`];
  if (className) classes.push(className);
  return (
    <button className={classes.join(" ")} type="button" disabled={disabled} {...rest} aria-label={label}>
      {icon}
    </button>
  );
}
