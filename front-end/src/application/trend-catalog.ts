import type { Trend } from "@/domain/trend";

/** Port: the trends the site explains to students. */
export interface TrendCatalog {
  findAll(): Promise<Trend[]>;
}
