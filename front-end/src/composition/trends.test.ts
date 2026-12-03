import { describe, expect, it } from "vitest";
import { specialties } from "@/domain/specialty";
import { loadTrends } from "./trends";

describe("loadTrends", () => {
  it("loads the trends of the catalog, for every specialty", async () => {
    const trends = await loadTrends();

    expect(trends.map(({ specialty }) => specialty)).toEqual(specialties);
    for (const { specialty, trends: specialtyTrends } of trends) {
      expect(new Set(specialtyTrends.map((trend) => trend.specialty))).toEqual(new Set([specialty]));
    }
  });
});
