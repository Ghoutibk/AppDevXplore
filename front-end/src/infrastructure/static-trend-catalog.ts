import type { TrendCatalog } from "@/application/trend-catalog";
import type { Trend } from "@/domain/trend";

/** Adapter: a catalog of trends written in the source code. */
export class StaticTrendCatalog implements TrendCatalog {
  private readonly trends: readonly Trend[];

  constructor(trends: readonly Trend[]) {
    this.trends = trends;
  }

  async findAll(): Promise<Trend[]> {
    return [...this.trends];
  }
}
