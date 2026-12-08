import React from "react";

const VARIANTS = ["primary", "accent", "solid", "secondary", "ghost"];
const SIZES = ["sm", "md", "lg"];

/* Square button. No radius, no gradient, no soft shadow. Styling lives in Button.css. */
export function Button({ variant = "primary", size = "md", disabled, block, href, as, className, children, iconLeft, iconRight, style, ...rest }) {
  const Tag = as ?? (href ? "a" : "button");
  const v = VARIANTS.includes(variant) ? variant : "primary";
  const s = SIZES.includes(size) ? size : "md";
  const classes = ["sl-button", `sl-button--${v}`, `sl-button--${s}`];
  if (block) classes.push("sl-button--block");
  if (className) classes.push(className);
  const iconLeftNode = iconLeft ? <span className="sl-button__icon">{iconLeft}</span> : null;
  const iconRightNode = iconRight ? <span className="sl-button__icon">{iconRight}</span> : null;
  const inner = <>{iconLeftNode}{children}{iconRightNode}</>;
  if (Tag === "button") {
    return <button className={classes.join(" ")} type="button" disabled={disabled} {...rest}>{inner}</button>;
  }
  if (disabled) {
    return <button className={classes.join(" ")} type="button" disabled
      id={rest.id} title={rest.title} aria-label={rest["aria-label"]}
      aria-labelledby={rest["aria-labelledby"]} aria-describedby={rest["aria-describedby"]}>{inner}</button>;
  }
  return <Tag className={classes.join(" ")} href={href} {...rest}>{inner}</Tag>;
}
