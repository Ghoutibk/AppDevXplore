import { specialties, type Specialty } from "@/domain/specialty";
import type { Tool } from "@/domain/tool";
import { toolKinds, type ToolKind } from "@/domain/tool-kind";
import type { ToolCatalog } from "./tool-catalog";

export interface KindTools {
  readonly kind: ToolKind;
  readonly tools: Tool[];
}

export interface ToolsOfSpecialty {
  readonly specialty: Specialty;
  readonly kinds: KindTools[];
}

/** Use case: the tools of the catalog, specialty by specialty, then kind by kind. */
export async function getTools(catalog: ToolCatalog): Promise<ToolsOfSpecialty[]> {
  const tools = await catalog.findAll();

  return specialties
    .map((specialty) => ({
      specialty,
      kinds: toolKinds
        .map((kind) => ({ kind, tools: tools.filter((tool) => tool.specialty === specialty && tool.kind === kind) }))
        .filter((kindTools) => kindTools.tools.length > 0),
    }))
    .filter((specialtyTools) => specialtyTools.kinds.length > 0);
}
