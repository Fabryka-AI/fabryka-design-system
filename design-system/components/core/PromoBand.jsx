import React from "react";

const LEVELS = [2, 3, 4, 5, 6];

/* Full-width promotional band: kicker, heading, short text and actions. Styling lives in PromoBand.css. */
export function PromoBand({ kicker, title, icon, actions, headingLevel = 2, className, children, style, ...rest }) {
  const id = React.useId();
  const Heading = `h${LEVELS.includes(headingLevel) ? headingLevel : 2}`;
  const classes = ["sl-promo-band"];
  if (className) classes.push(className);
  return (
    <section className={classes.join(" ")} aria-labelledby={id} {...rest}>
      {icon && <span className="sl-promo-band__icon" aria-hidden="true">{icon}</span>}
      <div className="sl-promo-band__body">
        {kicker && <p className="sl-promo-band__kicker">{kicker}</p>}
        <Heading id={id} className="sl-promo-band__title">{title}</Heading>
        {children && <div className="sl-promo-band__text">{children}</div>}
      </div>
      {actions && <div className="sl-promo-band__actions">{actions}</div>}
    </section>
  );
}
