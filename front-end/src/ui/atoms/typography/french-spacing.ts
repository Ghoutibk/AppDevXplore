const SPACE_BEFORE_HIGH_PUNCTUATION = / ([:;!?])/g;

/** French typography: high punctuation stays on the line of the word before it. */
export function withFrenchSpacing(text: string): string {
  return text.replace(SPACE_BEFORE_HIGH_PUNCTUATION, " $1");
}
