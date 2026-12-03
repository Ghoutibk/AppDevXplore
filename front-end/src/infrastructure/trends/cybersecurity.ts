import type { Trend } from "@/domain/trend";

export const cybersecurityTrends: readonly Trend[] = [
  {
    title: "Les passkeys remplacent les mots de passe",
    specialty: "cybersecurity",
    summary:
      "Une passkey est une paire de clés : la clé privée reste sur ton appareil, le site ne garde que la clé publique. Rien à retenir, rien d'utile à voler sur le serveur, et une fausse page de connexion ne peut pas s'en servir.",
    furtherReading: { label: "passkeys.dev", url: "https://passkeys.dev/" },
  },
  {
    title: "Sécuriser la chaîne d'approvisionnement logicielle",
    specialty: "cybersecurity",
    summary:
      "Un projet embarque des centaines de dépendances, et une seule bibliothèque piégée suffit à compromettre tous ceux qui l'installent. On apprend donc à inventorier ses dépendances, à vérifier leur origine et à signer ce qu'on publie.",
    furtherReading: { label: "Le cadre SLSA", url: "https://slsa.dev/" },
  },
  {
    title: "La sécurité des applications d'IA",
    specialty: "cybersecurity",
    summary:
      "Une application bâtie sur un modèle de langue ouvre de nouvelles failles : des consignes cachées dans un texte qui détournent le modèle, des fuites de données, un agent qui agit sans contrôle. L'OWASP les recense dans un top 10 dédié.",
    furtherReading: { label: "Top 10 de l'OWASP pour les LLM", url: "https://genai.owasp.org/llm-top-10/" },
  },
];
