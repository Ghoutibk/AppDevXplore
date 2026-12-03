import { describe, expect, it } from "vitest";
import type { Specialty } from "@/domain/specialty";
import type { Trend } from "@/domain/trend";
import { StaticTrendCatalog } from "./static-trend-catalog";

const trend = (title: string, specialty: Specialty): Trend => ({
  title,
  specialty,
  summary: "",
  furtherReading: { label: "", url: "" },
});

describe("StaticTrendCatalog", () => {
  it("finds all its trends, in the order they were written", async () => {
    const catalog = new StaticTrendCatalog([trend("DuckDB", "data"), trend("Passkeys", "cybersecurity")]);

    const trends = await catalog.findAll();

    expect(trends.map(({ title }) => title)).toEqual(["DuckDB", "Passkeys"]);
  });
});
