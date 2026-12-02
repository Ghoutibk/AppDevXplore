import { render, screen } from "@testing-library/react";
import type { GetStaticPropsContext } from "next";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import type { TrendsOfSpecialty } from "@/application/get-trends";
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

describe("Trends page", () => {
  it("presents the trends within the site frame", () => {
    render(<Trends />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Tendances" })).toBeInTheDocument();
    expect(screen.getByText(/Les technologies et les pratiques qui comptent en ce moment/)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("loads the trends when the site is built", async () => {
    expect(await getStaticProps({} as GetStaticPropsContext)).toEqual({ props: { trends } });
  });
});
