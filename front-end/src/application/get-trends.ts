import { specialties, type Specialty } from "@/domain/specialty";
import type { Trend } from "@/domain/trend";
import type { TrendCatalog } from "./trend-catalog";

export interface TrendsOfSpecialty {
  readonly specialty: Specialty;
  readonly trends: Trend[];
}

/** Use case: the trends of the catalog, specialty by specialty. */
export async function getTrends(catalog: TrendCatalog): Promise<TrendsOfSpecialty[]> {
  const trends = await catalog.findAll();

  return specialties
    .map((specialty) => ({ specialty, trends: trends.filter((trend) => trend.specialty === specialty) }))
    .filter((specialtyTrends) => specialtyTrends.trends.length > 0);
}
