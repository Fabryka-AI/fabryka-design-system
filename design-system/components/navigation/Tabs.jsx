"use client";
import React from "react";

export function Tabs({
  tabs = [], value, defaultValue, onChange, numbered = true, renderPanel,
  className, style, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, ...rest
}) {
  const id = React.useId();
  const items = tabs.map((tab) => typeof tab === "string" ? { value: tab, label: tab } : tab);
  const [inner, setInner] = React.useState(defaultValue ?? items[0]?.value);
  const [focused, setFocused] = React.useState();
  const selected = value === undefined ? inner : value;
  const active = items.some((tab) => tab.value === selected) ? selected : items[0]?.value;
  const tabbable = items.some((tab) => tab.value === focused) ? focused : active;
  const classes = ["sl-tabs"];
  if (className) classes.push(className);

  function handleKeyDown(event) {
    const buttons = Array.from(event.currentTarget.children);
    const index = buttons.indexOf(event.target);
    if (index < 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    let next;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % buttons.length; break;
      case "ArrowLeft": next = (index + buttons.length - 1) % buttons.length; break;
      case "Home": next = 0; break;
      case "End": next = buttons.length - 1; break;
      default: return;
    }
    event.preventDefault();
    buttons[next].focus();
  }

  return (
    <>
      <div {...rest} className={classes.join(" ")} role={renderPanel ? "tablist" : "group"}
        aria-label={ariaLabel} aria-labelledby={ariaLabelledBy} onKeyDown={renderPanel ? handleKeyDown : undefined}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setFocused(undefined);
        }}>
        {items.map((tab, index) => {
          const on = active === tab.value;
          return (
            <button key={tab.value} id={`${id}-tab-${index}`} role={renderPanel ? "tab" : undefined} aria-selected={renderPanel ? on : undefined}
              aria-pressed={renderPanel ? undefined : on}
              aria-controls={renderPanel ? `${id}-panel-${index}` : undefined}
              tabIndex={renderPanel ? (tabbable === tab.value ? 0 : -1) : undefined}
              className={on ? "sl-tab sl-tab--active" : "sl-tab"} type="button"
              onFocus={() => setFocused(tab.value)}
              onClick={() => {
                if (value === undefined) setInner(tab.value);
                onChange?.(tab.value);
              }}>
              {numbered && <span className="sl-tab__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>}
              <span className="sl-tab__label">{tab.label}</span>
            </button>
          );
        })}
      </div>
      {renderPanel && items.map((tab, index) => (
        <div key={tab.value} id={`${id}-panel-${index}`} role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`} hidden={active !== tab.value} tabIndex={0}>
          {renderPanel(tab.value)}
        </div>
      ))}
    </>
  );
}
