import { render, screen, within } from "@testing-library/react";
import type { GetStaticPropsContext } from "next";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { TrendsOfSpecialty } from "@/application/get-trends";
import type { Specialty } from "@/domain/specialty";
import type { Trend } from "@/domain/trend";
import Trends, { getStaticProps } from "@/pages/tendances";

const { trends } = vi.hoisted(() => ({
  trends: [
    { specialty: "data", trends: [] },
    { specialty: "cybersecurity", trends: [] },
    { specialty: "artificial-intelligence", trends: [] },
  ] as TrendsOfSpecialty[],
}));

vi.mock("next/head", () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

vi.mock("@/composition/trends", () => ({
  loadTrends: async () => trends,
}));

const trend = (title: string, specialty: Specialty): Trend => ({
  title,
  specialty,
  summary: "",
  furtherReading: { label: "", url: "" },
});

describe("Trends page", () => {
  it("presents the trends within the site frame", () => {
    render(<Trends trends={trends} />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Tendances" })).toBeInTheDocument();
    expect(screen.getByText(/Les technologies et les pratiques qui comptent en ce moment/)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("describes itself to browsers and search engines", () => {
    render(<Trends trends={trends} />);

    expect(document.title).toBe("Tendances · DevXplore");
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      "Les technologies et les pratiques qui comptent en ce moment en data, cybersécurité et IA, expliquées simplement pour les étudiants.",
    );
  });

  it("loads the trends when the site is built", async () => {
    expect(await getStaticProps({} as GetStaticPropsContext)).toEqual({ props: { trends } });
  });

  it.each([
    ["data", "Data"],
    ["cybersecurity", "Cybersécurité"],
    ["artificial-intelligence", "Intelligence artificielle"],
  ] as const)("gathers the %s trends in a section titled %s", (specialty, title) => {
    const specialtyTrends = trends.map((specialtyTrend) =>
      specialtyTrend.specialty === specialty
        ? { specialty, trends: [trend("First trend", specialty), trend("Second trend", specialty)] }
        : specialtyTrend,
    );

    render(<Trends trends={specialtyTrends} />);

    const section = within(screen.getByRole("region", { name: title }));
    expect(section.getAllByRole("heading", { level: 3 }).map(({ textContent }) => textContent)).toEqual([
      "First trend",
      "Second trend",
    ]);
  });

  it("invites students to share a trend, with the guide that explains how", () => {
    render(<Trends trends={trends} />);

    const invitation = within(screen.getByRole("region", { name: "Une tendance à partager ?" }));
    expect(invitation.getByRole("link", { name: "Proposer une tendance" })).toHaveAttribute(
      "href",
      "https://github.com/Ghoutibk/AppDevXplore/blob/main/CONTRIBUTING.md#proposer-une-tendance",
    );
  });
});
