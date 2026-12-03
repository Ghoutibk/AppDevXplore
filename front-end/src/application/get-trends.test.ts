import { describe, expect, it } from "vitest";
import type { Specialty } from "@/domain/specialty";
import type { Trend } from "@/domain/trend";
import { getTrends } from "./get-trends";
import type { TrendCatalog } from "./trend-catalog";

const trend = (title: string, specialty: Specialty): Trend => ({
  title,
  specialty,
  summary: "",
  furtherReading: { label: "", url: "" },
});

class FakeTrendCatalog implements TrendCatalog {
  private readonly trends: Trend[];

  constructor(trends: Trend[]) {
    this.trends = trends;
  }

  async findAll(): Promise<Trend[]> {
    return this.trends;
  }
}

describe("getTrends", () => {
  it("lists the trends specialty by specialty, in the order of the catalog", async () => {
    const catalog = new FakeTrendCatalog([
      trend("Local models", "artificial-intelligence"),
      trend("DuckDB", "data"),
      trend("Passkeys", "cybersecurity"),
      trend("Polars", "data"),
    ]);

    const trends = await getTrends(catalog);

    expect(trends.map(({ specialty, trends }) => [specialty, trends.map(({ title }) => title)])).toEqual([
      ["data", ["DuckDB", "Polars"]],
      ["cybersecurity", ["Passkeys"]],
      ["artificial-intelligence", ["Local models"]],
    ]);
  });

  it("leaves out the specialties that have no trend yet", async () => {
    const catalog = new FakeTrendCatalog([trend("DuckDB", "data"), trend("Local models", "artificial-intelligence")]);

    const trends = await getTrends(catalog);

    expect(trends.map(({ specialty }) => specialty)).toEqual(["data", "artificial-intelligence"]);
  });
});
