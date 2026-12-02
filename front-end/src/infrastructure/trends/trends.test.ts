import { describe, expect, it } from "vitest";
import type { Trend } from "@/domain/trend";
import { cybersecurityTrends } from "./cybersecurity";
import { dataTrends } from "./data";

const specialtiesOf = (trends: readonly Trend[]) => [...new Set(trends.map((trend) => trend.specialty))];

describe("trends", () => {
  it("explains data trends", () => {
    expect(specialtiesOf(dataTrends)).toEqual(["data"]);
  });

  it("explains cybersecurity trends", () => {
    expect(specialtiesOf(cybersecurityTrends)).toEqual(["cybersecurity"]);
  });
});
