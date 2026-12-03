import type { Trend } from "@/domain/trend";

export const dataTrends: readonly Trend[] = [
  {
    title: "DuckDB, l'analyse sans serveur",
    specialty: "data",
    summary:
      "Une base de données qui tient dans un fichier et interroge en SQL tes fichiers CSV ou Parquet, sans les importer. Elle analyse des millions de lignes sur un simple ordinateur portable.",
    furtherReading: { label: "Documentation de DuckDB", url: "https://duckdb.org/docs/" },
  },
  {
    title: "Polars, l'alternative rapide à pandas",
    specialty: "data",
    summary:
      "Une bibliothèque de tableaux de données écrite en Rust, qui fait travailler tous les cœurs de ton processeur. Sa syntaxe rappelle celle de pandas, et elle traite souvent les mêmes données bien plus vite.",
    furtherReading: { label: "Documentation de Polars", url: "https://docs.pola.rs/" },
  },
  {
    title: "Le lakehouse et ses tables ouvertes",
    specialty: "data",
    summary:
      "Les données restent dans des fichiers ouverts, sur un stockage bon marché, et un format de table comme Apache Iceberg les organise comme une base de données. Plusieurs outils lisent alors les mêmes tables sans les recopier.",
    furtherReading: { label: "Apache Iceberg", url: "https://iceberg.apache.org/" },
  },
];
