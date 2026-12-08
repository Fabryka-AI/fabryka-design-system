import React from "react";

/* Square box, red fill, hard square tick. Inspection-form logic. */
export function Checkbox({ label, hint, checked, defaultChecked, onChange, disabled, className, style, ...rest }) {
  const classes = ["sl-checkbox"];
  if (className) classes.push(className);
  return (
    <label className={classes.join(" ")}>
      <input className="sl-checkbox__input" type="checkbox" disabled={disabled} checked={checked} defaultChecked={checked === undefined ? defaultChecked : undefined} onChange={(e) => onChange?.(e.currentTarget.checked)} {...rest} />
      <span className="sl-checkbox__label">{label}</span>
      {hint && <span className="sl-checkbox__hint">{hint}</span>}
    </label>
  );
}
