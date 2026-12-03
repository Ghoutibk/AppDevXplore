import type { Tool } from "@/domain/tool";

export const dataTools: readonly Tool[] = [
  {
    name: "JupyterLab",
    specialty: "data",
    kind: "software",
    summary:
      "Des carnets où ton code, tes graphiques et tes notes se suivent : l'outil de base pour explorer un jeu de données pas à pas.",
    installation: { label: "Site de Jupyter", url: "https://jupyter.org/install" },
  },
  {
    name: "uv",
    specialty: "data",
    kind: "software",
    summary:
      "Installe Python et tes bibliothèques en quelques secondes, avec un environnement séparé pour chaque projet. Fini les conflits de versions d'un projet à l'autre.",
    installation: { label: "Documentation de uv", url: "https://docs.astral.sh/uv/getting-started/installation/" },
  },
  {
    name: "DBeaver",
    specialty: "data",
    kind: "software",
    summary:
      "Un client SQL gratuit qui se connecte à presque toutes les bases de données : tu y parcours les tables et tu y écris tes requêtes.",
    installation: { label: "Site de DBeaver", url: "https://dbeaver.io/download/" },
  },
  {
    name: "xlsx",
    specialty: "data",
    kind: "agent-skill",
    summary:
      "Apprend à ton agent à lire, nettoyer et produire des tableurs : formules, mise en forme, graphiques, conversion entre CSV et Excel.",
    installation: { label: "anthropics/skills", url: "https://github.com/anthropics/skills/tree/main/skills/xlsx" },
  },
  {
    name: "huggingface-datasets",
    specialty: "data",
    kind: "agent-skill",
    summary:
      "Apprend à ton agent à explorer les jeux de données du Hugging Face Hub : parcourir les lignes, filtrer, chercher du texte, lire les statistiques.",
    installation: {
      label: "huggingface/skills",
      url: "https://github.com/huggingface/skills/tree/main/skills/huggingface-datasets",
    },
  },
];
