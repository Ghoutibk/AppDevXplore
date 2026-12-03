import type { Tool } from "@/domain/tool";

/** Port: the tools the site recommends to students. */
export interface ToolCatalog {
  findAll(): Promise<Tool[]>;
}
