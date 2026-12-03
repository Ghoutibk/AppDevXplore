import type { Tool } from "@/domain/tool";

export const artificialIntelligenceTools: readonly Tool[] = [
  {
    name: "PyTorch",
    specialty: "artificial-intelligence",
    kind: "software",
    summary:
      "La bibliothèque de référence pour construire et entraîner des réseaux de neurones en Python. Son site te donne la commande d'installation adaptée à ta machine.",
    installation: { label: "Site de PyTorch", url: "https://pytorch.org/get-started/locally/" },
  },
  {
    name: "Ollama",
    specialty: "artificial-intelligence",
    kind: "software",
    summary:
      "Télécharge un modèle de langue ouvert et fais-le tourner sur ton ordinateur en une commande. Il s'appelle aussi depuis ton code, par une API locale.",
    installation: { label: "Site d'Ollama", url: "https://ollama.com/download" },
  },
  {
    name: "Hugging Face CLI",
    specialty: "artificial-intelligence",
    kind: "software",
    summary:
      "La commande hf télécharge des modèles et des jeux de données depuis le Hugging Face Hub, et y publie les tiens. Elle s'installe avec la bibliothèque huggingface_hub.",
    installation: {
      label: "Documentation de Hugging Face",
      url: "https://huggingface.co/docs/huggingface_hub/guides/cli",
    },
  },
  {
    name: "trl-training",
    specialty: "artificial-intelligence",
    kind: "agent-skill",
    summary:
      "Apprend à ton agent à écrire et déboguer l'entraînement d'un modèle de langue avec la bibliothèque TRL : ajustement supervisé, DPO, GRPO.",
    installation: {
      label: "huggingface/skills",
      url: "https://github.com/huggingface/skills/tree/main/skills/trl-training",
    },
  },
  {
    name: "huggingface-gradio",
    specialty: "artificial-intelligence",
    kind: "agent-skill",
    summary:
      "Apprend à ton agent à construire une interface web avec Gradio, pour faire essayer ton modèle en quelques lignes de Python.",
    installation: {
      label: "huggingface/skills",
      url: "https://github.com/huggingface/skills/tree/main/skills/huggingface-gradio",
    },
  },
];
