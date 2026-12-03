import { getTools, type ToolsOfSpecialty } from "@/application/get-tools";
import { StaticToolCatalog } from "@/infrastructure/static-tool-catalog";
import { artificialIntelligenceTools } from "@/infrastructure/tools/artificial-intelligence";
import { cybersecurityTools } from "@/infrastructure/tools/cybersecurity";
import { dataTools } from "@/infrastructure/tools/data";

const catalog = new StaticToolCatalog([...dataTools, ...cybersecurityTools, ...artificialIntelligenceTools]);

/** Loads the tools from the catalog written in the source code. */
export function loadTools(): Promise<ToolsOfSpecialty[]> {
  return getTools(catalog);
}
