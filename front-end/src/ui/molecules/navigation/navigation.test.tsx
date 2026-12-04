import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Navigation } from "./navigation";

const router = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("next/compat/router", () => ({
  useRouter: () => router,
}));

const currentLinks = () =>
  within(screen.getByRole("navigation"))
    .getAllByRole("link")
    .filter((link) => link.getAttribute("aria-current") === "page")
    .map((link) => link.textContent);

describe("Navigation", () => {
  beforeEach(() => {
    router.pathname = "/";
  });

  it("is a navigation landmark named by its label", () => {
    render(<Navigation label="Navigation principale" />);

    expect(screen.getByRole("navigation", { name: "Navigation principale" })).toBeInTheDocument();
  });

  it("leads to the pages of the site, in menu order", () => {
    render(<Navigation label="Navigation principale" />);

    const links = within(screen.getByRole("navigation")).getAllByRole("link");
    expect(links.map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
      ["Projets", "/#specialites"],
      ["Tendances", "/tendances"],
      ["Outils", "/outils"],
      ["GitHub", "/tendances-github"],
    ]);
  });

  it.each([
    ["/tendances", "Tendances"],
    ["/outils", "Outils"],
    ["/tendances-github", "GitHub"],
  ])("marks the link to %s as the current page", (pathname, label) => {
    router.pathname = pathname;

    render(<Navigation label="Navigation principale" />);

    expect(currentLinks()).toEqual([label]);
  });

  it("marks the projects as the current page on the projects of a specialty", () => {
    router.pathname = "/projets/[specialty]";

    render(<Navigation label="Navigation principale" />);

    expect(currentLinks()).toEqual(["Projets"]);
  });

  it("marks no link as the current page on the home page", () => {
    render(<Navigation label="Navigation principale" />);

    expect(currentLinks()).toEqual([]);
  });
});
