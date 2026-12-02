import type { Trend } from "@/domain/trend";

export const artificialIntelligenceTrends: readonly Trend[] = [
  {
    title: "Les agents qui utilisent des outils",
    specialty: "artificial-intelligence",
    summary:
      "Un agent est un modèle de langue qui ne se contente pas de répondre : il choisit des outils, les appelle et enchaîne les étapes jusqu'au résultat. Le protocole ouvert MCP normalise la façon de lui brancher ces outils.",
    furtherReading: { label: "Model Context Protocol", url: "https://modelcontextprotocol.io/" },
  },
  {
    title: "Le RAG : répondre à partir de tes documents",
    specialty: "artificial-intelligence",
    summary:
      "Plutôt que de réentraîner un modèle, on cherche les passages utiles dans tes documents et on les lui donne avec la question. Il répond alors à partir de sources précises, qu'il peut citer.",
    furtherReading: { label: "Le RAG avancé, par Hugging Face", url: "https://huggingface.co/learn/cookbook/advanced_rag" },
  },
  {
    title: "Les modèles qui tournent sur ton ordinateur",
    specialty: "artificial-intelligence",
    summary:
      "Des modèles ouverts, allégés par quantification, tournent maintenant sur un ordinateur portable. Tes données restent chez toi, et tu expérimentes sans payer d'API.",
    furtherReading: { label: "Ollama", url: "https://ollama.com/" },
  },
];
