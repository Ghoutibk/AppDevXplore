import { describe, expect, it } from "vitest";
import type { Specialty } from "@/domain/specialty";
import type { Tool } from "@/domain/tool";
import { StaticToolCatalog } from "./static-tool-catalog";

const tool = (name: string, specialty: Specialty): Tool => ({
  name,
  specialty,
  kind: "software",
  summary: "",
  installation: { label: "", url: "" },
});

describe("StaticToolCatalog", () => {
  it("finds all its tools, in the order they were written", async () => {
    const catalog = new StaticToolCatalog([tool("JupyterLab", "data"), tool("Wireshark", "cybersecurity")]);

    const tools = await catalog.findAll();

    expect(tools.map(({ name }) => name)).toEqual(["JupyterLab", "Wireshark"]);
  });
});
