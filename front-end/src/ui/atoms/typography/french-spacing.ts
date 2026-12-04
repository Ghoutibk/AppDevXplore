import { Children, type ReactNode } from "react";

const SPACE_BEFORE_HIGH_PUNCTUATION = / ([:;!?])/g;

/** French typography: high punctuation stays on the line of the word before it. */
export function withFrenchSpacing(text: string): string {
  return text.replace(SPACE_BEFORE_HIGH_PUNCTUATION, " $1");
}

/** Applies French spacing to the texts among some React children, leaving the elements as they are. */
export function withFrenchSpacingIn(children: ReactNode): ReactNode {
  return Children.map(children, (child) => (typeof child === "string" ? withFrenchSpacing(child) : child));
}
