import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Tool } from "@/domain/tool";
import { ToolCard } from "./tool-card";

const wireshark: Tool = {
  name: "Wireshark",
  specialty: "cybersecurity",
  kind: "software",
  summary: "Capture le trafic de ton réseau et décortique chaque paquet.",
  installation: { label: "Site de Wireshark", url: "https://www.wireshark.org/download.html" },
};

describe("ToolCard", () => {
  it("names the tool with a level-4 heading and says what it does", () => {
    render(<ToolCard tool={wireshark} />);

    expect(screen.getByRole("heading", { level: 4, name: "Wireshark" })).toBeInTheDocument();
    expect(screen.getByText("Capture le trafic de ton réseau et décortique chaque paquet.")).toBeInTheDocument();
  });

  it("links to the page that explains how to install the tool", () => {
    render(<ToolCard tool={wireshark} />);

    expect(screen.getByRole("link", { name: "Pour l'installer : Site de Wireshark" })).toHaveAttribute(
      "href",
      "https://www.wireshark.org/download.html",
    );
  });
});
