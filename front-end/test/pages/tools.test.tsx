import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import Tools from "@/pages/outils";

vi.mock("next/head", () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

describe("Tools page", () => {
  it("presents the tools within the site frame", () => {
    render(<Tools />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Outils et skills" })).toBeInTheDocument();
    expect(screen.getByText(/Les outils à installer pour pratiquer ta spécialité/)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });
});
