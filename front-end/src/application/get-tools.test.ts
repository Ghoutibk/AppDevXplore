import { describe, expect, it } from "vitest";
import type { Specialty } from "@/domain/specialty";
import type { Tool } from "@/domain/tool";
import type { ToolKind } from "@/domain/tool-kind";
import { getTools } from "./get-tools";
import type { ToolCatalog } from "./tool-catalog";

const tool = (name: string, specialty: Specialty, kind: ToolKind): Tool => ({
  name,
  specialty,
  kind,
  summary: "",
  installation: { label: "", url: "" },
});

class FakeToolCatalog implements ToolCatalog {
  private readonly tools: Tool[];

  constructor(tools: Tool[]) {
    this.tools = tools;
  }

  async findAll(): Promise<Tool[]> {
    return this.tools;
  }
}

const namesOf = (tools: Awaited<ReturnType<typeof getTools>>) =>
  tools.map(({ specialty, kinds }) => [specialty, kinds.map(({ kind, tools }) => [kind, tools.map(({ name }) => name)])]);

describe("getTools", () => {
  it("lists the tools specialty by specialty, software first then agent skills", async () => {
    const catalog = new FakeToolCatalog([
      tool("trl-training", "artificial-intelligence", "agent-skill"),
      tool("xlsx", "data", "agent-skill"),
      tool("PyTorch", "artificial-intelligence", "software"),
      tool("JupyterLab", "data", "software"),
      tool("static-analysis", "cybersecurity", "agent-skill"),
      tool("uv", "data", "software"),
      tool("Wireshark", "cybersecurity", "software"),
    ]);

    const tools = await getTools(catalog);

    expect(namesOf(tools)).toEqual([
      ["data", [["software", ["JupyterLab", "uv"]], ["agent-skill", ["xlsx"]]]],
      ["cybersecurity", [["software", ["Wireshark"]], ["agent-skill", ["static-analysis"]]]],
      ["artificial-intelligence", [["software", ["PyTorch"]], ["agent-skill", ["trl-training"]]]],
    ]);
  });

  it("leaves out the kinds of tools a specialty has none of yet", async () => {
    const catalog = new FakeToolCatalog([
      tool("JupyterLab", "data", "software"),
      tool("static-analysis", "cybersecurity", "agent-skill"),
      tool("PyTorch", "artificial-intelligence", "software"),
      tool("trl-training", "artificial-intelligence", "agent-skill"),
    ]);

    const tools = await getTools(catalog);

    expect(tools.map(({ specialty, kinds }) => [specialty, kinds.map(({ kind }) => kind)])).toEqual([
      ["data", ["software"]],
      ["cybersecurity", ["agent-skill"]],
      ["artificial-intelligence", ["software", "agent-skill"]],
    ]);
  });

  it("leaves out the specialties that have no tool yet", async () => {
    const catalog = new FakeToolCatalog([
      tool("JupyterLab", "data", "software"),
      tool("trl-training", "artificial-intelligence", "agent-skill"),
    ]);

    const tools = await getTools(catalog);

    expect(tools.map(({ specialty }) => specialty)).toEqual(["data", "artificial-intelligence"]);
  });
});
