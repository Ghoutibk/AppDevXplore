import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ToolGroup } from "./tool-group";

describe("ToolGroup", () => {
  it("titles the group with a level-3 heading and a description", () => {
    render(<ToolGroup title="À installer sur ta machine" description="Des logiciels gratuits." tools={[]} />);

    expect(screen.getByRole("heading", { level: 3, name: "À installer sur ta machine" })).toBeInTheDocument();
    expect(screen.getByText("Des logiciels gratuits.")).toBeInTheDocument();
  });
});
