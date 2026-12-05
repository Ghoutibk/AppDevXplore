# Contribuer à DevXplore

Merci de donner un coup de main ! Ces règles gardent le code lisible pour les prochaines promos.
Lis aussi le [README](README.md), qui décrit l'architecture.

## Démarrer

```bash
cd front-end
npm install      # installe les dépendances et active les hooks git (.githooks)
npm run dev      # http://localhost:3000
```

Avant chaque commit, le hook `pre-commit` lance le lint, le contrôle des types et les tests.
Le hook `commit-msg` refuse tout message qui ne suit pas Conventional Commits.

## Le cycle de travail

1. Crée une branche depuis `main` pour un lot de travail : `feat/projets-par-specialite`, `fix/favicon`…
2. Avance en **baby steps** : un comportement, un test vert, un commit.
3. Ouvre une PR vers `main` en remplissant le modèle. **Le mainteneur relit, valide et fusionne.**
   La fusion met le site en ligne.
4. Une PR porte **au plus trois fonctionnalités**.

### Baby steps : un commit = un changement

Un commit ne contient qu'**un** changement : un comportement, un composant ou un correctif.
On ne regroupe jamais plusieurs composants ou plusieurs comportements dans un même commit,
même quand on fige l'existant. Avant d'ouvrir une PR, relis `git log main..HEAD` et découpe tout
commit dont le message relie deux choses indépendantes par « and ».

### TDD

Pas une ligne de code de production sans un test rouge d'abord, vu rouge **pour la bonne raison**
(lis le message d'échec). Puis le code le plus simple qui le fait passer, puis le refactoring.

- La logique (`domain`, `application`) se teste avec Vitest, dans un fichier `*.test.ts` à côté du module.
- Les composants se testent avec Testing Library (`*.test.tsx`), par ce que voit l'utilisateur :
  rôles, textes, libellés. Jamais par les classes CSS.
- Les tests ne touchent jamais le réseau : les sources externes (API GitHub…) sont remplacées par des doublures.

### Messages de commit

[Conventional Commits](https://www.conventionalcommits.org/fr/), **en anglais**, courts et clairs :

```
type(scope): description
```

- types : `feat`, `fix`, `refactor`, `test`, `docs`, `style`, `chore`, `build`, `ci`, `perf`, `revert` ;
- scopes : la couche ou la zone touchée (`domain`, `application`, `infrastructure`, `composition`,
  `ui`, `pages`, `architecture`, `deps`, `seo`…).

Exemples : `feat(domain): add specialty`, `fix(seo): load favicon from site root`.

## Proposer une idée de projet

Les idées de projets vivent dans `front-end/src/infrastructure/project-ideas/`, un fichier par
spécialité : `data.ts`, `cybersecurity.ts` et `artificial-intelligence.ts`. Pour en proposer une,
ajoute un objet à la liste du bon fichier :

```ts
{
  title: "Créer un tableau de bord interactif",
  specialty: "data",
  level: "beginner", // ou "intermediate", "advanced"
  summary: "Ce que l'étudiant construit, en une ou deux phrases, à l'impératif et au tutoiement.",
  skills: ["Streamlit", "Graphiques interactifs", "Mise en ligne"],
  startingPoint: { label: "Documentation de Streamlit", url: "https://docs.streamlit.io/" },
},
```

- `skills` : trois compétences ou outils que le projet fait pratiquer.
- `startingPoint` : une seule ressource pour démarrer, gratuite et en accès libre. Vérifie que le lien répond.
- En cybersécurité, ne propose que des projets qui se pratiquent dans un cadre légal : ses propres
  machines ou une plateforme d'entraînement.

La page de la spécialité affiche l'idée dans la section de son niveau, dans l'ordre du fichier.

## Proposer une tendance

Les tendances vivent dans `front-end/src/infrastructure/trends/`, un fichier par spécialité :
`data.ts`, `cybersecurity.ts` et `artificial-intelligence.ts`. Pour en proposer une, ajoute un objet à
la liste du bon fichier :

```ts
{
  title: "DuckDB, l'analyse sans serveur",
  specialty: "data",
  summary: "Ce que c'est et pourquoi ça compte en ce moment, en une ou deux phrases, au tutoiement.",
  furtherReading: { label: "Documentation de DuckDB", url: "https://duckdb.org/docs/" },
},
```

- `summary` : explique la tendance à un étudiant qui n'en a jamais entendu parler, sans jargon.
- `furtherReading` : une seule ressource pour en savoir plus, gratuite et en accès libre. Vérifie que
  le lien répond.
- Une tendance qui n'est plus d'actualité peut être retirée : propose-le dans une pull request.

La page « Tendances » affiche la tendance dans la section de sa spécialité, dans l'ordre du fichier.

## Proposer un outil ou un skill

Les outils vivent dans `front-end/src/infrastructure/tools/`, un fichier par spécialité : `data.ts`,
`cybersecurity.ts` et `artificial-intelligence.ts`. Pour en proposer un, ajoute un objet à la liste
du bon fichier :

```ts
{
  name: "Wireshark",
  specialty: "cybersecurity",
  kind: "software", // ou "agent-skill"
  summary: "Ce que l'outil fait pour l'étudiant, en une ou deux phrases, au tutoiement.",
  installation: { label: "Site de Wireshark", url: "https://www.wireshark.org/download.html" },
},
```

- `kind` : `"software"` pour un logiciel à installer sur sa machine, `"agent-skill"` pour un skill
  d'agent IA (un dossier avec un fichier `SKILL.md`, pour Claude Code, Codex…).
- `installation` : la page officielle qui explique comment l'installer. Pour un skill, le dossier du
  skill sur GitHub. Vérifie que le lien répond.
- Un outil doit être gratuit. Un skill doit venir d'un dépôt public dont tu as lu le code : un skill
  peut lancer des commandes sur la machine de l'étudiant.
- En cybersécurité, rappelle dans `summary` le cadre légal quand l'outil sert à attaquer.

La page « Outils et skills » affiche l'outil dans la section de sa spécialité, logiciels d'abord,
dans l'ordre du fichier.

## Règles d'ingénierie

- **Clean Architecture** : les dépendances vont toujours vers le domaine (voir le README).
  `test/architecture/layers.test.ts` le vérifie : étends-le si tu ajoutes une couche.
- **Atomic design** : un niveau de `ui` ne dépend jamais d'un niveau supérieur.
  `test/architecture/atomic-design.test.ts` le vérifie.
- **DDD** : le code parle le langage du métier. Ajoute chaque nouveau concept au tableau
  « Langage omniprésent » du README.
- **SOLID, KISS, DRY** : petits modules, ports étroits, la solution la plus simple qui passe les tests,
  une seule source pour chaque connaissance.
- **Langues** : code, noms et messages de commit en anglais ; contenu du site, documentation et
  descriptions de PR en français.
- **Dépendances** : n'en ajoute une que si elle est vraiment nécessaire, et explique pourquoi dans la PR.
