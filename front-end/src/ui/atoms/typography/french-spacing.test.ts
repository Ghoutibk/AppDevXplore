import { describe, expect, it } from "vitest";
import { withFrenchSpacing } from "./french-spacing";

const NO_BREAK_SPACE = " ";

describe("withFrenchSpacing", () => {
  it.each([":", ";", "!", "?"])("keeps « %s » on the line of the word before it", (mark) => {
    expect(withFrenchSpacing(`Pour démarrer ${mark} data.gouv.fr`)).toBe(
      `Pour démarrer${NO_BREAK_SPACE}${mark} data.gouv.fr`,
    );
  });

  it("leaves the text without a space before high punctuation as it is", () => {
    expect(withFrenchSpacing("Voir https://duckdb.org/docs/?lang=fr, puis lance-toi.")).toBe(
      "Voir https://duckdb.org/docs/?lang=fr, puis lance-toi.",
    );
  });
});
