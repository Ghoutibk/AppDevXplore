import { render, screen } from "@testing-library/react";
import type { GetStaticPropsContext } from "next";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { ToolsOfSpecialty } from "@/application/get-tools";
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

describe("Tools page", () => {
  it("presents the tools within the site frame", () => {
    render(<Tools />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Outils et skills" })).toBeInTheDocument();
    expect(screen.getByText(/Les outils à installer pour pratiquer ta spécialité/)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("loads the tools when the site is built", async () => {
    expect(await getStaticProps({} as GetStaticPropsContext)).toEqual({ props: { tools } });
  });
});
