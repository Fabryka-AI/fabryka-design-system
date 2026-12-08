import React from "react";

const SIZES = ["sm", "md", "lg"];

/* Field label sits above in mono caps; the input itself is a hairline box, no radius. */
export function Input({ label, hint, error, prefix, suffix, size = "md", className, style, id: explicitId, "aria-invalid": ariaInvalid, "aria-describedby": ariaDescribedBy, ...rest }) {
  const generatedId = React.useId();
  const id = explicitId ?? generatedId;
  const hintId = error || hint ? `${id}-message` : undefined;
  const describedBy = [ariaDescribedBy, hintId].filter(Boolean).join(" ") || undefined;
  const s = SIZES.includes(size) ? size : "md";
  const classes = ["sl-field", `sl-field--${s}`];
  if (error) classes.push("sl-field--invalid");
  if (className) classes.push(className);
  return (
    <label className={classes.join(" ")} htmlFor={id}>
      {label && <span className="sl-field__label">{label}</span>}
      <span className="sl-field__control">
        {prefix && <span className="sl-field__prefix">{prefix}</span>}
        <input className="sl-field__input" id={id} {...rest} aria-invalid={error ? true : ariaInvalid} aria-describedby={describedBy} />
        {suffix && <span className="sl-field__suffix">{suffix}</span>}
      </span>
      {(error || hint) && <span className="sl-field__message" id={hintId}>{error || hint}</span>}
    </label>
  );
}
