import type { ToolCatalog } from "@/application/tool-catalog";
import type { Tool } from "@/domain/tool";

/** Adapter: a catalog of tools written in the source code. */
export class StaticToolCatalog implements ToolCatalog {
  private readonly tools: readonly Tool[];

  constructor(tools: readonly Tool[]) {
    this.tools = tools;
  }

  async findAll(): Promise<Tool[]> {
    return [...this.tools];
  }
}
