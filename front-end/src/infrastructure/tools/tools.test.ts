import { describe, expect, it } from "vitest";
import type { Tool } from "@/domain/tool";
import { toolKinds } from "@/domain/tool-kind";
import { artificialIntelligenceTools } from "./artificial-intelligence";
import { cybersecurityTools } from "./cybersecurity";
import { dataTools } from "./data";

const specialtiesOf = (tools: readonly Tool[]) => [...new Set(tools.map((tool) => tool.specialty))];
const kindsCovered = (tools: readonly Tool[]) => toolKinds.filter((kind) => tools.some((tool) => tool.kind === kind));

describe("tools", () => {
  it("equips data students with software and agent skills", () => {
    expect(specialtiesOf(dataTools)).toEqual(["data"]);
    expect(kindsCovered(dataTools)).toEqual(toolKinds);
  });

  it("equips cybersecurity students with software and agent skills", () => {
    expect(specialtiesOf(cybersecurityTools)).toEqual(["cybersecurity"]);
    expect(kindsCovered(cybersecurityTools)).toEqual(toolKinds);
  });

  it("equips artificial intelligence students with software and agent skills", () => {
    expect(specialtiesOf(artificialIntelligenceTools)).toEqual(["artificial-intelligence"]);
    expect(kindsCovered(artificialIntelligenceTools)).toEqual(toolKinds);
  });
});
