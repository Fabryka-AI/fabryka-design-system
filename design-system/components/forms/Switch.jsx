import React from "react";

/* Industrial rocker switch: square travel, no bounce, no legend. */
export function Switch({ checked, defaultChecked, onChange, label, disabled, className, style, ...rest }) {
  const classes = ["sl-switch"];
  if (className) classes.push(className);
  return (
    <label className={classes.join(" ")}>
      <input className="sl-switch__input" disabled={disabled} checked={checked} defaultChecked={checked === undefined ? defaultChecked : undefined} onChange={(e) => onChange?.(e.currentTarget.checked)} {...rest} type="checkbox" role="switch" />
      <span className="sl-switch__track">
        <span className="sl-switch__thumb"></span>
      </span>
      {label && <span className="sl-switch__label">{label}</span>}
    </label>
  );
}
