import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Tool } from "@/domain/tool";
import { ToolGroup } from "./tool-group";

const tool = (name: string): Tool => ({
  name,
  specialty: "cybersecurity",
  kind: "software",
  summary: "",
  installation: { label: "", url: "" },
});

describe("ToolGroup", () => {
  it("titles the group with a level-3 heading and a description", () => {
    render(<ToolGroup title="À installer sur ta machine" description="Des logiciels gratuits." tools={[]} />);

    expect(screen.getByRole("heading", { level: 3, name: "À installer sur ta machine" })).toBeInTheDocument();
    expect(screen.getByText("Des logiciels gratuits.")).toBeInTheDocument();
  });

  it("lists its tools in order", () => {
    render(
      <ToolGroup
        title="À installer sur ta machine"
        description="Des logiciels gratuits."
        tools={[tool("Wireshark"), tool("Nmap")]}
      />,
    );

    const names = screen
      .getAllByRole("listitem")
      .map((item) => within(item).getByRole("heading", { level: 4 }).textContent);
    expect(names).toEqual(["Wireshark", "Nmap"]);
  });
});
