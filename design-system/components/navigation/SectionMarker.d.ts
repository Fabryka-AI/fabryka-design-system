import type * as React from "react";

/** Section head: heavy rule + section number + condensed caps title + meta. */
export interface SectionMarkerProps {
  /** Rendered as "§02" with a red section sign. */
  number?: string;
  title: string;
  /** Right-hand mono meta, e.g. "WARSAW / 2026". */
  meta?: string;
  rule?: "heavy" | "hair";
  className?: string;
}
export function SectionMarker(props: SectionMarkerProps): React.JSX.Element;
