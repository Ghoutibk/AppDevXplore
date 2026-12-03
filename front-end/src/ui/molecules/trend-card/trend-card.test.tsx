import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Trend } from "@/domain/trend";
import { TrendCard } from "./trend-card";

const duckDb: Trend = {
  title: "DuckDB, l'analyse sans serveur",
  specialty: "data",
  summary: "Une base de données qui tient dans un fichier et interroge en SQL tes fichiers CSV.",
  furtherReading: { label: "Documentation de DuckDB", url: "https://duckdb.org/docs/" },
};

describe("TrendCard", () => {
  it("titles the trend with a level-3 heading and explains it", () => {
    render(<TrendCard trend={duckDb} />);

    expect(screen.getByRole("heading", { level: 3, name: "DuckDB, l'analyse sans serveur" })).toBeInTheDocument();
    expect(
      screen.getByText("Une base de données qui tient dans un fichier et interroge en SQL tes fichiers CSV."),
    ).toBeInTheDocument();
  });

  it("links to the resource that explains the trend further", () => {
    render(<TrendCard trend={duckDb} />);

    expect(screen.getByRole("link", { name: "En savoir plus : Documentation de DuckDB" })).toHaveAttribute(
      "href",
      "https://duckdb.org/docs/",
    );
  });
});
