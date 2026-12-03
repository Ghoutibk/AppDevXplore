import { describe, expect, it } from "vitest";
import { specialties } from "@/domain/specialty";
import { toolKinds } from "@/domain/tool-kind";
import { loadTools } from "./tools";

describe("loadTools", () => {
  it("loads the tools of the catalog, of every kind, for every specialty", async () => {
    const tools = await loadTools();

    expect(tools.map(({ specialty }) => specialty)).toEqual(specialties);
    for (const { specialty, kinds } of tools) {
      expect(kinds.map(({ kind }) => kind)).toEqual(toolKinds);
      expect(new Set(kinds.flatMap(({ tools }) => tools.map((tool) => tool.specialty)))).toEqual(new Set([specialty]));
    }
  });
});
