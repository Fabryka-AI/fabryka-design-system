import React from "react";

const TONES = ["paper", "flat", "carbon", "red"];

/* Hairline square panel. Optional mono header rail and corner index. Styling lives in Card.css. */
export function Card({ label, index, tone = "paper", hoverable, flush, className, children, style, ...rest }) {
  const t = TONES.includes(tone) ? tone : "paper";
  const classes = ["sl-card", `sl-card--${t}`];
  if (hoverable) classes.push("sl-card--hoverable");
  if (flush) classes.push("sl-card--flush");
  if (className) classes.push(className);
  return (
    <div className={classes.join(" ")} {...rest}>
      {(label || index) && (
        <div className="sl-card__header">
          {label && <span className="sl-card__label">{label}</span>}
          {index && <span className="sl-card__index">{index}</span>}
        </div>
      )}
      <div className="sl-card__body">{children}</div>
    </div>
  );
}
