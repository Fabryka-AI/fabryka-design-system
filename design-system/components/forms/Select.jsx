import React from "react";

const SIZES = ["sm", "md", "lg"];

/* Native select in the sl-field chassis; the chevron is CSS-drawn, not a glyph. */
export function Select({ label, options = [], hint, size = "md", className, style, id: explicitId, ...rest }) {
  const generatedId = React.useId();
  const id = explicitId ?? generatedId;
  const s = SIZES.includes(size) ? size : "md";
  const classes = ["sl-field", `sl-field--${s}`];
  if (className) classes.push(className);
  return (
    <label className={classes.join(" ")} htmlFor={id}>
      {label && <span className="sl-field__label">{label}</span>}
      <span className="sl-field__control">
        <select className="sl-field__input" id={id} {...rest}>
          {options.map((o) => {
            const v = typeof o === "string" ? o : o.value;
            const l = typeof o === "string" ? o : o.label;
            return <option key={v} value={v}>{l}</option>;
          })}
        </select>
        <span className="sl-field__chevron" aria-hidden="true"></span>
      </span>
      {hint && <span className="sl-field__message">{hint}</span>}
    </label>
  );
}
