import { getTrends, type TrendsOfSpecialty } from "@/application/get-trends";
import { StaticTrendCatalog } from "@/infrastructure/static-trend-catalog";
import { artificialIntelligenceTrends } from "@/infrastructure/trends/artificial-intelligence";
import { cybersecurityTrends } from "@/infrastructure/trends/cybersecurity";
import { dataTrends } from "@/infrastructure/trends/data";

const catalog = new StaticTrendCatalog([...dataTrends, ...cybersecurityTrends, ...artificialIntelligenceTrends]);

/** Loads the trends from the catalog written in the source code. */
export function loadTrends(): Promise<TrendsOfSpecialty[]> {
  return getTrends(catalog);
}
