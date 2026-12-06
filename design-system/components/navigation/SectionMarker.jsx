import React from "react";

/* §-numbered section head with a full-width rule. The spine of every long page. */
export function SectionMarker({ number, title, meta, rule = "heavy", className, style, ...rest }) {
  const r = rule === "hair" ? "hair" : "heavy";
  const classes = ["sl-section-marker", `sl-section-marker--${r}`];
  if (className) classes.push(className);
  return (
    <div className={classes.join(" ")} {...rest}>
      <div className="sl-section-marker__rule" />
      <div className="sl-section-marker__head">
        {number && <span className="sl-section-marker__number">§{number}</span>}
        <span className="sl-section-marker__title">{title}</span>
      </div>
      {meta && <span className="sl-section-marker__meta">{meta}</span>}
    </div>
  );
}
