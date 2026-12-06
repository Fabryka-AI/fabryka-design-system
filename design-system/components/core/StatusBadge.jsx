import React from "react";

const STATES = ["live", "running", "pass", "fail", "warn", "queued", "offline"];
const PULSE = ["live", "running"];

/* State, not decoration. Green appears ONLY through this component. Styling lives in StatusBadge.css. */
export function StatusBadge({ state = "live", label, showDot = true, className, style, ...rest }) {
  const s = STATES.includes(state) ? state : "live";
  const classes = ["sl-status", `sl-status--${s}`];
  if (PULSE.includes(s)) classes.push("sl-status--pulse");
  if (className) classes.push(className);
  return (
    <span className={classes.join(" ")} {...rest}>
      {showDot && <span className="sl-status__dot" />}
      <span className="sl-status__label">{label}</span>
    </span>
  );
}
