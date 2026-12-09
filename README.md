# revisionEMLYON

Révise en détente les cours que tu n'as pas suivi à l'EM Lyon.

**revisionEMLYON** est un skill pour Claude. Tu lui donnes tes supports de cours (PDF, slides, notes) et il en fait **une page interactive** : une leçon expliquée comme si tu découvrais le sujet, un quiz, la leçon suivante… puis un **examen blanc** et un **bilan de tes points faibles**.

## Ce que tu obtiens

- Un **plan méthodique** construit d'abord (notions classées par prérequis, un objectif par leçon, affiché en tête de page), puis des leçons qui le suivent, expliquées comme si tu découvrais le sujet : notions en **gras**, exemples en *italique*, tableaux, schémas, icônes et encadrés (« À retenir », « Cas fictif », « Attention »).
- Pour les notions complexes, une petite **flèche « Pour aller plus loin »** sous la notion : des compléments, pas forcément issus du cours, signalés « Hors cours » avec leur source.
- Des exemples **immersifs sur des cas fictifs** (un personnage, un lieu, un enjeu), présentés en trois temps : la scène, ce qui se passe, le lien avec la notion.
- Des questions de quiz et d'examen du **même type que les exemples mais avec des données nouvelles**, pour qu'on ne puisse pas répondre en recopiant.
- Un quiz après chaque leçon : 2 bonnes réponses par notion, rappels des notions ratées, mini-cas d'application.
- Une barre de progression sur le côté droit et de petites animations (désactivées si tu réduis les animations sur ton appareil).
- Un examen blanc au format de ton vrai examen, avec chrono, corrigé et auto-notation.
- Un seul fichier `index.html` à ouvrir ou à partager. Ta progression est retenue dans ton navigateur.
- Couleurs inspirées de la charte emlyon, avec mode sombre automatique.

## Installation

**Dans Claude Code**

```bash
git clone https://github.com/edgarsiblini-pixel/revisionEMLYON.git ~/.claude/skills/revisionEMLYON
```

Relance Claude Code : le skill `revisionEMLYON` est disponible.

**Dans l'application Claude (claude.ai)**

1. Sur la page GitHub du dépôt, clique sur **Code**, puis **Download ZIP**.
2. Dans les réglages de Claude, dans la partie consacrée aux skills, ajoute le fichier ZIP téléchargé.

Le chemin exact des menus peut varier selon ton appareil et ton organisation.

## Utilisation

Dans une conversation avec Claude, joins tes supports de cours et écris par exemple :

> Utilise le skill revisionEMLYON pour préparer mon examen à partir de ce cours.

Claude lit tout le cours, l'organise en un plan, puis écrit le parcours en le suivant. Un premier sous-agent écrit et contrôle les exemples (cas fictifs immersifs, cohérence avec le cours, clarté pour un novice, données nouvelles dans les questions). Un second relit l'ensemble (fidélité, couverture, utilité, pédagogie). Le texte est écrit comme le ferait un professeur, avec de vraies phrases, peu de virgules, pas de point-virgule et des paragraphes aérés. Puis Claude te livre la page.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `SKILL.md` | Les instructions du skill (c'est lui que Claude lit) |
| `assets/page.html` | Le moteur de la page : interface, quiz, examen, thème, icônes, flèches dépliables, animations |
| `scripts/build.py` | Assemble `course.js` et le moteur en un seul `index.html` |
| `scripts/test_course.py` | Joue tout le parcours dans un navigateur pour vérifier qu'il fonctionne |
| `exemple/course.js` | Petit cours d'exemple (inventé) pour essayer |

## Essayer l'exemple

Il faut Python 3 et Node.js (npm).

```bash
python3 scripts/build.py exemple/course.js index.html
open index.html          # sous Windows : start index.html ; sous Linux : xdg-open index.html
```

Pour lancer aussi le test automatique :

```bash
pip install playwright && playwright install chromium
python3 scripts/test_course.py index.html
```

## Animations (GSAP)

Les animations utilisent [GSAP](https://gsap.com). La bibliothèque n'est pas stockée dans ce dépôt : `build.py` la télécharge avec `npm` à la première construction, puis l'intègre à la page. Sans réseau, la page se construit quand même, sans animations. GSAP reste soumis à sa propre licence : <https://gsap.com/standard-license>.

## Personnaliser les couleurs

Toutes les couleurs sont des variables au début de `assets/page.html` (lignes `:root`, mode clair et mode sombre). Le rouge emlyon utilisé est une approximation, le code officiel n'étant pas publié en ligne : remplace-le par celui de la charte si tu l'as.
