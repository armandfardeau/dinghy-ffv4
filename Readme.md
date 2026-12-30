![CI-CD](https://github.com/armandfardeau/dinghy-ffv4/actions/workflows/ci_cd.yml/badge.svg?branch=main)
![Version](https://img.shields.io/github/v/tag/armandfardeau/dinghy-ffv4?color=32c753&label=Version&logo=Version&logoColor=2b3236&sort=semver)

This project is done with Hugo cms and aims to help prepare the passage of level 4 of the French sailing federation.

# Local development:
```bash
docker compose up --build
```
Then visit `http://localhost:1313/dinghy-ffv4/`

For local Markdown linting, use the Ruby version in `.ruby-version` and run `bundle install`.

The `main` branch is deployed automatically

## Parcours par compétence

Les deux langues partagent les clés de `data/skills.yaml` et les correspondances de
`data/question_skills.yaml`. Les questions de régate `recall`, `signal` et `race`
portent sur les pavillons de rappel ou le format d’un duel, sans critère équivalent.
Les sujets A et B restent entiers. Leurs résultats alimentent le tableau de bord.
Les séries par branche tirent au plus dix questions dans le quiz seul.

Après `hugo --minify`, lancer `ruby tests/quiz.rb` pour obtenir les effectifs et les
lacunes par branche, contrôler les deux langues et les liens. Lancer aussi
`ruby tests/seo.rb`, `ruby tests/catalog.rb`, `ruby tests/render.rb` et `node --test`.

Les objectifs choisis sont des identifiants de gestes dans `dinghy.goals.v1`,
communs aux deux langues. L’impression A4 s’effectue dans le navigateur.
Elle exclut les réponses libres et l’historique détaillé.

### Mesure du parcours

| Événement GA4 | Déclenchement | Paramètres ajoutés |
| --- | --- | --- |
| `skill_tree_view` | Chargement de l’arbre | view, language |
| `skill_branch_open` | Accès direct ou changement d’ancre vers une branche ou un geste | view, language, branch |
| `skill_lesson_open` | Clic vers un cours dans l’arbre | view, language, branch |
| `skill_quiz_start` | Première saisie de chaque tentative ciblée | language, branch |
| `evaluation_view_switch` | Clic vers l’autre vue | view, language |

Les valeurs proviennent du site généré. La vue de départ vaut `tree` ou `level`,
la langue `fr` ou `en` et la branche `helm`, `trim`, `crew`, `safety`, `nature` ou
`prepare`. Aucun score, réponse, texte libre ou identifiant personnel n’est ajouté.

Après déploiement, contrôler les cinq événements dans GA4 en parcourant l’arbre,
un cours, un quiz et la grille. Dans Search Console, vérifier l’indexation des
douze URL `docs/annexes/training-*/` françaises et anglaises. Pour chaque page,
relever les clics et impressions des 28 premiers jours complets après indexation.
