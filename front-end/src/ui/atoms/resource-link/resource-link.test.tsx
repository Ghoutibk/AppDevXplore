import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ResourceLink } from "./resource-link";

describe("ResourceLink", () => {
  it("links to its resource under its label", () => {
    render(<ResourceLink href="https://www.data.gouv.fr/">Pour démarrer : data.gouv.fr</ResourceLink>);

    expect(screen.getByRole("link", { name: "Pour démarrer : data.gouv.fr" })).toHaveAttribute(
      "href",
      "https://www.data.gouv.fr/",
    );
  });

  it("keeps high punctuation on the line of the word before it", () => {
    render(<ResourceLink href="https://www.data.gouv.fr/">Pour démarrer : data.gouv.fr</ResourceLink>);

    expect(screen.getByRole("link").textContent).toBe("Pour démarrer : data.gouv.fr ");
  });
});
