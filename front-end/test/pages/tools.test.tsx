import { render, screen, within } from "@testing-library/react";
import type { GetStaticPropsContext } from "next";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { ToolsOfSpecialty } from "@/application/get-tools";
import type { Specialty } from "@/domain/specialty";
import type { Tool } from "@/domain/tool";
import type { ToolKind } from "@/domain/tool-kind";
import Tools, { getStaticProps } from "@/pages/outils";

const { tools } = vi.hoisted(() => ({
  tools: [
    { specialty: "data", kinds: [] },
    { specialty: "cybersecurity", kinds: [] },
    { specialty: "artificial-intelligence", kinds: [] },
  ] as ToolsOfSpecialty[],
}));

vi.mock("next/head", () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

vi.mock("@/composition/tools", () => ({
  loadTools: async () => tools,
}));

const tool = (name: string, specialty: Specialty, kind: ToolKind): Tool => ({
  name,
  specialty,
  kind,
  summary: "",
  installation: { label: "", url: "" },
});

describe("Tools page", () => {
  it("presents the tools within the site frame", () => {
    render(<Tools tools={tools} />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Outils et skills" })).toBeInTheDocument();
    expect(screen.getByText(/Les outils à installer pour pratiquer ta spécialité/)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("describes itself to browsers and search engines", () => {
    render(<Tools tools={tools} />);

    expect(document.title).toBe("Outils et skills · DevXplore");
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      "Les outils à installer et les skills d'agents IA pour pratiquer la data, la cybersécurité et l'IA, choisis pour les étudiants.",
    );
  });

  it("loads the tools when the site is built", async () => {
    expect(await getStaticProps({} as GetStaticPropsContext)).toEqual({ props: { tools } });
  });

  it.each([
    ["data", "Data"],
    ["cybersecurity", "Cybersécurité"],
    ["artificial-intelligence", "Intelligence artificielle"],
  ] as const)("gathers the %s tools in a section titled %s, software first then agent skills", (specialty, title) => {
    const specialtyTools = tools.map((specialtyTool) =>
      specialtyTool.specialty === specialty
        ? {
            specialty,
            kinds: [
              { kind: "software" as const, tools: [tool("First software", specialty, "software")] },
              { kind: "agent-skill" as const, tools: [tool("First skill", specialty, "agent-skill")] },
            ],
          }
        : specialtyTool,
    );

    render(<Tools tools={specialtyTools} />);

    const section = within(screen.getByRole("region", { name: title }));
    expect(section.getAllByRole("heading", { level: 3 }).map(({ textContent }) => textContent)).toEqual([
      "À installer sur ta machine",
      "Skills pour ton agent IA",
    ]);
    expect(section.getAllByRole("heading", { level: 4 }).map(({ textContent }) => textContent)).toEqual([
      "First software",
      "First skill",
    ]);
  });

  it("invites students to share a tool, with the guide that explains how", () => {
    render(<Tools tools={tools} />);

    const invitation = within(screen.getByRole("region", { name: "Un outil ou un skill à partager ?" }));
    expect(invitation.getByRole("link", { name: "Proposer un outil" })).toHaveAttribute(
      "href",
      "https://github.com/Ghoutibk/AppDevXplore/blob/main/CONTRIBUTING.md#proposer-un-outil-ou-un-skill",
    );
  });
});
