# DevXplore

Le site de **DevXplore**, l'association de développement de l'école. Il rassemble des ressources
pour les étudiants :

- des **exemples de projets** à réaliser, selon la spécialité : data, cybersécurité, IA ;
- les **tendances** du moment ;
- les **skills et outils** à installer ;
- les **tendances GitHub** : les dépôts qui montent.

## Démarrer

Il faut Node.js 24 (la version utilisée par la CI).

```bash
cd front-end
npm install       # dépendances + activation des hooks git
npm run dev       # http://localhost:3000
```

| Commande            | Rôle                                                       |
| ------------------- | ---------------------------------------------------------- |
| `npm run dev`       | serveur de développement                                   |
| `npm test`          | tests (Vitest et Testing Library)                          |
| `npm run lint`      | ESLint                                                     |
| `npm run typecheck` | contrôle des types TypeScript                              |
| `npm run build`     | export statique dans `front-end/out`                       |
| `npm run deploy`    | build puis déploiement sur Firebase Hosting (`devxplore-off`) |

Le build interroge l'API de recherche de GitHub pour la page « Tendances GitHub » : il lui faut un
accès réseau. Sans jeton, GitHub accepte 10 recherches par minute, assez pour un build. Pour relever
cette limite, définis `GITHUB_TOKEN` (un jeton GitHub sans droit particulier) : la CI le fait déjà.
La liste est donc figée au moment du build : elle se met à jour à chaque déploiement, au moins une
fois par jour (voir « Mise en ligne »).

## Mise en ligne

La CI (`.github/workflows/ci.yml`) met le site en ligne sur Firebase Hosting, une fois le lint, les
types, les tests et le build passés :

- après chaque fusion dans `main` ;
- chaque matin, vers 5 h UTC, pour que les tendances GitHub restent fraîches ;
- à la main, depuis l'onglet **Actions** du dépôt : workflow « CI », bouton « Run workflow » sur `main`.

Le job `deploy` publie le build que la CI vient de vérifier. Il se connecte à Firebase avec le secret
`FIREBASE_SERVICE_ACCOUNT` : la clé JSON d'un compte de service qui n'a que le rôle
« Administrateur Firebase Hosting ». Pour le recréer :

1. dans la console Google Cloud du projet `devxplore-off`, crée un compte de service avec ce seul rôle ;
2. dans l'onglet « Clés » de ce compte, crée une clé JSON ;
3. enregistre-la comme secret du dépôt avec `gh secret set FIREBASE_SERVICE_ACCOUNT < cle.json`,
   puis supprime le fichier.

N'utilise pas la clé « Admin SDK » des paramètres du projet Firebase : elle donne bien plus de droits
que nécessaire.

GitHub suspend les workflows planifiés d'un dépôt public resté 60 jours sans activité : il suffit
alors de réactiver le workflow « CI » dans l'onglet **Actions**.

`npm run deploy` reste possible depuis sa machine, avec la Firebase CLI connectée au projet.

## Architecture

Next.js (pages router), TypeScript et Tailwind CSS, exporté en site statique et hébergé sur
Firebase Hosting.

### Clean Architecture

Le code de `front-end/src` est découpé en couches. Les dépendances vont toujours vers le domaine :

| Couche            | Rôle                                                         | Peut dépendre de                                   |
| ----------------- | ------------------------------------------------------------ | -------------------------------------------------- |
| `domain`          | entités et règles métier, en TypeScript pur                  | rien d'autre                                       |
| `application`     | cas d'usage et ports (interfaces vers l'extérieur)           | `domain`                                           |
| `infrastructure`  | adaptateurs qui implémentent les ports (catalogue, API GitHub…) | `domain`, `application`                         |
| `composition`     | seul endroit qui branche les adaptateurs sur les cas d'usage | `domain`, `application`, `infrastructure`          |
| `ui`              | composants React, en atomic design                           | `domain`                                           |
| `pages`           | routes Next.js : appellent les cas d'usage, rendent un template | `domain`, `application`, `composition`, `ui`, `styles` |

`domain` et `application` n'importent aucun paquet externe (ni React, ni Next).
`test/architecture/layers.test.ts` vérifie ces règles à chaque lancement des tests.

### Atomic design

`front-end/src/ui` suit l'atomic design :

| Niveau      | Contenu                                                    | Exemple                     |
| ----------- | ---------------------------------------------------------- | --------------------------- |
| `atoms`     | plus petits éléments, sans logique métier                  | `Typography`, `Seo`         |
| `molecules` | petits groupes d'atomes                                    | une carte de projet         |
| `organisms` | sections complètes de l'interface                          | l'en-tête, une grille de projets |
| `templates` | mise en page d'une page, sans données réelles              | le gabarit d'une page de liste |

Les pages Next.js de `src/pages` remplissent les templates avec les données des cas d'usage.
Un niveau ne dépend jamais d'un niveau supérieur : `test/architecture/atomic-design.test.ts` le vérifie.

### Identité visuelle

Les couleurs et l'échelle typographique sont des jetons Tailwind, définis dans
`front-end/src/styles/globals.css`. On écrit `bg-cream`, `text-accent` ou `text-h2`, jamais une
couleur en dur.

| Jeton         | Valeur    | Usage                                              |
| ------------- | --------- | -------------------------------------------------- |
| `cream`       | `#F3EEE3` | fond des pages                                     |
| `surface`     | `#FBF8F2` | cartes                                             |
| `ink`         | `#111111` | texte, encarts sombres                             |
| `muted`       | `#5A554C` | texte secondaire                                   |
| `accent`      | `#D9541E` | boutons, pictogrammes, grands titres               |
| `accent-text` | `#B04318` | petit texte orange, assez contrasté sur le crème   |
| `accent-soft` | `#F7E2D6` | fond des badges et des pictogrammes                |
| `line`        | `#DED6C6` | bordures                                           |

Le texte utilise Figtree, la police par défaut du design system Astryx de Meta. Les surtitres et le
terminal utilisent JetBrains Mono. Les deux sont chargées par `next/font` dans `src/pages/_app.tsx`.
Tout texte passe par l'atome `Typography` et ses 14 variantes, de `display` à `caption4`. Il applique
la typographie française : l'espace avant « : ; ! ? » devient insécable, pour que la ponctuation ne
passe jamais seule en début de ligne. Écris donc une espace ordinaire, `Typography` s'occupe du reste.

### Langage omniprésent

Les concepts du métier, tels que le code les nomme. Chaque nouveau concept s'ajoute à ce tableau.

| Terme           | Dans le code  | Définition                                                                 |
| --------------- | ------------- | -------------------------------------------------------------------------- |
| Spécialité      | `Specialty`   | domaine d'études des étudiants : data, cybersécurité ou intelligence artificielle |
| Dépôt           | `Repository`  | projet open source hébergé sur GitHub                                       |
| Dépôt qui monte | `rising`      | dépôt créé ces 30 derniers jours, classé par nombre d'étoiles               |
| Incontournable  | `mostStarred` | dépôt le plus étoilé de sa spécialité, tous temps confondus                 |
| Projet          | `Project`     | idée de projet qu'un étudiant peut réaliser pour pratiquer sa spécialité    |
| Niveau          | `Level`       | expérience que demande un projet : débutant, intermédiaire ou avancé        |
| Compétence      | `skills`      | outil ou savoir-faire qu'un projet fait pratiquer                           |
| Point de départ | `startingPoint` | ressource en ligne pour démarrer un projet                                |
| Tendance        | `Trend`       | technologie ou pratique qui compte en ce moment dans une spécialité, expliquée simplement |
| Pour en savoir plus | `furtherReading` | ressource en ligne qui explique une tendance plus en détail            |
| Outil           | `Tool`        | ce qu'un étudiant installe pour pratiquer sa spécialité : un logiciel ou un skill d'agent IA |
| Logiciel        | `software`    | outil à installer sur sa machine                                            |
| Skill d'agent IA | `agent-skill` | outil qui apprend une tâche à un agent de code (Claude Code, Codex…) : un dossier avec un fichier `SKILL.md` |
| Installation    | `installation` | page officielle qui explique comment installer un outil                    |

## Contribuer

Les règles (baby steps, TDD, Conventional Commits, PR) sont dans [CONTRIBUTING.md](CONTRIBUTING.md).
