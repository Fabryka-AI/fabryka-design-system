"use client";
import React from "react";

/* Numbered tabs — 01 / 02 / 03. Active tab is carbon-underlined, mono caps. */
export function Tabs({ tabs = [], value, defaultValue, onChange, numbered = true, className, style, ...rest }) {
  const first = typeof tabs[0] === "string" ? tabs[0] : tabs[0] && tabs[0].value;
  const [inner, setInner] = React.useState(defaultValue || first);
  const sel = value === undefined ? inner : value;
  const classes = ["sl-tabs"];
  if (className) classes.push(className);
  return (
    <div className={classes.join(" ")} {...rest} role="tablist">
      {tabs.map((t, i) => {
        const v = typeof t === "string" ? t : t.value;
        const l = typeof t === "string" ? t : t.label;
        const on = sel === v;
        const tabClasses = ["sl-tab"];
        if (on) tabClasses.push("sl-tab--active");
        return (
          <button key={v} role="tab" aria-selected={on} className={tabClasses.join(" ")} type="button" onClick={() => { if (value === undefined) setInner(v); onChange && onChange(v); }}>
            {numbered && <span className="sl-tab__number">{String(i + 1).padStart(2, "0")}</span>}
            <span className="sl-tab__label">{l}</span>
          </button>
        );
      })}
    </div>
  );
}
