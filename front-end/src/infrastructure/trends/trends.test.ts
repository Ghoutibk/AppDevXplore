import { describe, expect, it } from "vitest";
import type { Trend } from "@/domain/trend";
import { dataTrends } from "./data";

const specialtiesOf = (trends: readonly Trend[]) => [...new Set(trends.map((trend) => trend.specialty))];

describe("trends", () => {
  it("explains data trends", () => {
    expect(specialtiesOf(dataTrends)).toEqual(["data"]);
  });
});
