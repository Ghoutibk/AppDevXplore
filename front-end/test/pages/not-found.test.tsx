import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import NotFound from "@/pages/404";

vi.mock("next/head", () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

describe("Not found page", () => {
  it("tells lost visitors the page does not exist, within the site frame", () => {
    render(<NotFound />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: "Page introuvable" })).toBeInTheDocument();
    expect(screen.getByText(/Cette page n'existe pas, ou elle a changé d'adresse/)).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("names itself in the browser tab", () => {
    render(<NotFound />);

    expect(document.title).toBe("Page introuvable · DevXplore");
    expect(document.head.querySelector('meta[name="description"]')).toHaveAttribute(
      "content",
      "Cette page de DevXplore n'existe pas, ou elle a changé d'adresse.",
    );
  });

  it("leads lost visitors back to the home page", () => {
    render(<NotFound />);

    expect(screen.getByRole("link", { name: "Revenir à l'accueil" })).toHaveAttribute("href", "/");
  });
});
