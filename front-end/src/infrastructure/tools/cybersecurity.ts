import type { Tool } from "@/domain/tool";

export const cybersecurityTools: readonly Tool[] = [
  {
    name: "Wireshark",
    specialty: "cybersecurity",
    kind: "software",
    summary:
      "Capture le trafic de ton réseau et décortique chaque paquet, protocole par protocole. Le meilleur moyen de voir ce qui circule vraiment.",
    installation: { label: "Site de Wireshark", url: "https://www.wireshark.org/download.html" },
  },
  {
    name: "Nmap",
    specialty: "cybersecurity",
    kind: "software",
    summary:
      "Découvre les machines d'un réseau, leurs ports ouverts et les services qui y tournent. À lancer seulement sur tes machines ou sur un réseau où tu en as l'autorisation.",
    installation: { label: "Site de Nmap", url: "https://nmap.org/download" },
  },
  {
    name: "ZAP",
    specialty: "cybersecurity",
    kind: "software",
    summary:
      "Un proxy qui intercepte les échanges entre ton navigateur et une application web, puis y cherche des failles. Parfait pour t'entraîner sur OWASP Juice Shop.",
    installation: { label: "Site de ZAP", url: "https://www.zaproxy.org/download/" },
  },
  {
    name: "static-analysis",
    specialty: "cybersecurity",
    kind: "agent-skill",
    summary:
      "Apprend à ton agent à chercher des failles dans du code avec CodeQL et Semgrep, puis à lire leurs résultats.",
    installation: {
      label: "trailofbits/skills",
      url: "https://github.com/trailofbits/skills/tree/main/plugins/static-analysis",
    },
  },
  {
    name: "supply-chain-risk-auditor",
    specialty: "cybersecurity",
    kind: "agent-skill",
    summary:
      "Apprend à ton agent à auditer les dépendances d'un projet : failles connues, projets abandonnés, scripts lancés à l'installation.",
    installation: {
      label: "trailofbits/skills",
      url: "https://github.com/trailofbits/skills/tree/main/plugins/supply-chain-risk-auditor",
    },
  },
];
