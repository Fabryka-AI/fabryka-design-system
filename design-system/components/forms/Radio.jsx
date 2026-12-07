import React from "react";

/* Radio group. Square markers — the system has no circles except status LEDs. */
export function Radio({ name, options = [], value, defaultValue, onChange, direction = "column", disabled, className, style, ...rest }) {
  const sel = value === undefined ? defaultValue : value;
  const classes = ["sl-radio"];
  if (direction === "row") classes.push("sl-radio--row");
  if (className) classes.push(className);
  return (
    <div className={classes.join(" ")} {...rest} role="radiogroup">
      {options.map((o) => {
        const v = typeof o === "string" ? o : o.value;
        const l = typeof o === "string" ? o : o.label;
        const on = sel === v;
        return (
          <label key={v} className="sl-radio__option">
            <input className="sl-radio__input" type="radio" name={name} value={v} disabled={disabled} checked={value === undefined ? undefined : on} defaultChecked={value === undefined ? on : undefined} onChange={(e) => onChange?.(e.currentTarget.value)} />
            <span className="sl-radio__label">{l}</span>
          </label>
        );
      })}
    </div>
  );
}
