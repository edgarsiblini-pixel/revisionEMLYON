---
name: revisionEMLYON
description: Transforme des supports de cours en parcours interactif (leçon, quiz, leçon suivante) avec examen blanc. À utiliser pour apprendre, réviser ou préparer un examen à partir d'un cours.
---

# Parcours de révision interactif

Produire une page à scroller : leçon 1, quiz, leçon 2, quiz… puis examen blanc et bilan.
L'utilisateur part souvent de zéro et ne veut rien taper : il lit et il clique.

Le moteur est fourni (`assets/page.html`). N'écrire que le contenu, dans un fichier `course.js`.
Ne pas réécrire l'interface : c'est ce qui rend le résultat fiable et rapide.

## 1. Lire tout le cours
- Lire chaque fichier en entier. Ouvrir aussi les pages qui ne sont que des images (schémas, grilles) : leur contenu manque dans le texte extrait.
- Dresser l'inventaire des notions utiles pour comprendre le cours et réussir l'examen (fichier de travail `inventaire.md`). Écarter anecdotes, redites, exemples décoratifs et digressions ; les lister dans une section « Écartées » avec la raison, pour pouvoir les justifier.
- Relever dans les supports le format, la durée et la date de l'examen. S'ils sont absents, poser une seule question à ce sujet ; sans réponse, prévoir un examen rédigé sur étude de cas.
- Signaler à l'utilisateur ce qui est illisible, contradictoire ou absent. Ne pas combler avec des connaissances extérieures.

## 2. Construire le fil conducteur
- Ordonner les leçons du plus simple au plus intégré (définir, comprendre, appliquer), 4 à 8 notions par leçon. Chaque leçon ne suppose que ce qui a été enseigné avant.
- Fil rouge facultatif. Si la matière s'y prête (gestion, marketing, droit, stratégie…), inventer un cas unique qui avance à chaque leçon et le présenter comme inventé. Si elle est technique ou procédurale (Excel, maths, comptabilité…), ne pas en créer : utiliser un exemple court et concret par notion. Dans ce cas, laisser `intro` sobre (objectif et plan) et `story` vide.
- Si l'examen est proche, proposer un découpage du temps dans la réponse finale.

## 3. Écrire course.js
Format exact (HTML autorisé dans `intro`, `story`, `html`, `statement`, `answer`) :

```js
window.COURSE = {
  id: "negociation",            // stable : sert à retenir la progression
  title: "Négociation",
  intro: "<p>Le fil rouge (exemple inventé)…</p>",
  lessons: [{
    title: "Qu'est-ce que négocier ?",
    story: "L'épisode du fil rouge",
    html: "<h3>…</h3><p>…</p>",
    notions: [{
      name: "Définition",
      questions: [
        {type: "cours", q: "…", good: "…", bad: ["…", "…"], why: "…"},
        {type: "cas",   q: "…", good: "…", bad: ["…", "…"], why: "…"},
        {type: "cours", q: "…", good: "…", bad: ["…", "…"], why: "…"}
      ]
    }]
  }],
  exam: {
    format: "Rédaction sur étude de cas, 1h30, papier",
    minutes: 90,
    statement: "<p>Énoncé du cas (inventé)…</p>",
    questions: [{q: "…", points: 5, answer: "<p>Corrigé…</p>", grid: ["critère attendu", "…"]}]
  }
};
```

### Leçons : expliquer comme à quelqu'un qui découvre le cours
Le champ `html` de chaque leçon est le cœur du parcours. Il doit permettre de comprendre sans aucune autre source. Le lecteur ne connaît rien du sujet.

Pour chaque notion, dans cet ordre :
1. **Pourquoi c'est important** : une ou deux phrases qui donnent envie de lire et situent la notion dans le cours.
2. **L'idée en une phrase simple**, sans jargon, avec une comparaison de la vie courante quand elle aide.
3. **La définition précise** du cours, où chaque terme technique est défini à sa première apparition.
4. **Le détail** : les éléments, étapes, types ou conditions, un par un, chacun expliqué en une ou deux phrases (pas une simple liste de mots).
5. **Un exemple concret** expliqué pas à pas, puis relier chaque étape de l'exemple à la définition.
6. **L'erreur fréquente** : la confusion classique, et pourquoi elle est fausse.
7. **À retenir** : l'essentiel en 1 à 3 lignes.

Mise en forme obligatoire (HTML). Le moteur fournit déjà les styles : utiliser ces classes, sans couleur en dur.
- Notions importantes, définitions et mots-clés en **gras** (`<strong>`).
- Tous les exemples en *italique* (`<em>`), toujours introduits par « Exemple : ».
- Sous-titres `<h3>` par notion (rouge emlyon automatique), paragraphes de 3 lignes maximum, listes et tableaux plutôt que blocs de texte. Les tableaux ont un en-tête rouge foncé et des lignes alternées automatiques.
- Encadrés, avec un libellé court en tête :
  - `<div class="callout"><span class="lbl">À retenir</span><p>…</p></div>`
  - `<div class="callout exemple"><span class="lbl">Exemple</span><p><em>…</em></p></div>`
  - `<div class="callout attention"><span class="lbl">Attention</span><p>…</p></div>`
- Contenu visuel dans chaque leçon : au moins un élément parmi tableau comparatif, schéma ou formule mise en valeur. Schéma d'étapes ou de cycle : `<div class="schema"><div class="box">Étape 1</div><div class="arrow">→</div><div class="box cle">Notion clé</div>…</div>`. Un schéma est préféré à un paragraphe quand il montre un lien entre notions. Pour un schéma plus complexe, SVG en ligne avec `var(--acc)`, `var(--line)`, `var(--arrow)`.
- Un court récapitulatif en fin de leçon, dans `<div class="recap">` : tableau « notion / en une phrase ».

Couleurs : charte emlyon business school, déjà codée dans les variables du moteur (`page.html`), pour les leçons comme pour les quiz, en mode clair et sombre. Le rouge emlyon (`--acc`, approximation `#B3202D` car le code officiel n'est pas publié en ligne) sert de couleur d'accent ; les neutres sont chauds, l'ambre sert uniquement aux encadrés « Attention » et les bonnes réponses restent en vert.
- Dans le contenu, ne jamais écrire de code couleur : utiliser les classes ci-dessus ou les variables `var(--acc)`, `var(--ink)`, `var(--mute)`, `var(--line)`, `var(--soft)`. Cela garantit la cohérence et le mode sombre.
- Si l'utilisateur fournit les codes officiels d'emlyon ou une autre charte, changer uniquement les variables des lignes `:root` de la copie de `page.html` (clair et sombre).
- Une couleur = un rôle, le même dans toutes les leçons. Jamais de néon, de rouge vif ni d'autre teinte.

Le niveau de détail suit le cours : tout ce qu'un support précise (formules, critères, étapes, noms, chiffres) figure dans la leçon. Rien d'extérieur au cours.

### Quiz et examen
- Chaque notion de l'inventaire figure dans une leçon ET dans au moins un quiz.
- Au moins 3 questions par notion, dont au moins un mini-cas (`type: "cas"`) où il faut appliquer la notion à une situation.
- `why` explique la raison en une ou deux phrases ; répéter la bonne réponse n'apprend rien.
- Mauvaises réponses plausibles (confusions fréquentes), de longueur proche de la bonne, pour qu'on ne devine pas à la forme.
- Toute question trouve sa réponse dans la leçon.
- Rien de superflu : chaque phrase d'une leçon et chaque question sert une notion de l'inventaire. Supprimer le reste.
- L'examen blanc reprend le format réel, mobilise plusieurs leçons et totalise 20 points. Pour un examen en QCM, ajouter à la place `qcm: [questions au même format que les quiz]`.

## 4. Faire vérifier le contenu par un sous-agent
Avant d'assembler, lancer un sous-agent relecteur (outil Agent) qui n'a pas vu la rédaction. Lui donner les supports d'origine, `inventaire.md` et `course.js`, et lui demander un rapport court sur 5 points :
1. **Fidélité** : chaque leçon synthétise correctement le cours, sans erreur ni ajout extérieur au cours.
2. **Couverture** : aucune notion utile du cours n'est absente des leçons ou des quiz.
3. **Utilité** : les notions enseignées servent l'examen ; lister tout élément superflu (contenu, question, exemple).
4. **Pédagogie** : un débutant comprend chaque leçon sans autre source ; lister les passages obscurs, trop courts ou sautés, et les notions expliquées sans exemple.
5. **Forme** : exemples en italique, notions en gras, au moins un élément visuel par leçon, encadrés « À retenir » et « Attention » présents, classes du moteur utilisées, aucune couleur en dur.
Corriger chaque écart signalé dans `course.js`, puis relancer la vérification si les corrections sont importantes. Si aucun outil de sous-agent n'est disponible, faire cette relecture soi-même en suivant les mêmes 5 points.

## 5. Assembler et tester
```bash
python3 <skill>/scripts/build.py course.js index.html
python3 <skill>/scripts/test_course.py index.html
```
Le test joue tout le parcours dans un navigateur (installer `playwright` si besoin). Corriger chaque ERREUR, examiner chaque AVERTISSEMENT. Ouvrir ensuite une leçon dans le navigateur et vérifier visuellement que gras, italique, tableaux, schémas, encadrés et couleurs s'affichent correctement et restent lisibles. Puis relire `inventaire.md` et vérifier notion par notion qu'aucune ne manque.

## 6. Livrer
Publier `index.html` comme artefact si c'est possible, sinon envoyer le fichier. Répondre en quelques lignes : le lien ou le fichier, le nombre de leçons et de notions, les notions écartées comme non utiles, les points incertains du cours, et par où commencer.

## Règles du moteur (déjà codées)
- 2 bonnes réponses par notion ; après une erreur, une autre question de la même notion revient.
- Leçon suivante bloquée tant que le quiz n'est pas validé.
- Rappels cumulés : jusqu'à 3 notions ratées auparavant reviennent dans les quiz suivants.
- Examen blanc débloqué à la fin, avec chrono, corrigé et grille d'auto-notation.
- Bilan des points faibles, classé par nombre d'erreurs.
- Barre de progression fixe sur le côté droit : pourcentage de lecture de la leçon affichée (ou de l'examen et du bilan), avec son libellé.
- Animations GSAP discrètes : apparition douce des sections et des questions, rebond de la bonne réponse, secousse de la mauvaise, pastille de notion qui se remplit, déverrouillage de l'étape suivante. Elles sont désactivées automatiquement si l'utilisateur a demandé de réduire les animations. GSAP n'est pas stocké dans le skill : `build.py` le télécharge avec npm à la première construction, puis l'intègre à la page (un seul fichier, aucun réseau nécessaire pour la lire). Sans réseau, la page est construite sans animations et reste fonctionnelle ; le signaler à l'utilisateur.

Si l'utilisateur demande un autre réglage, modifier une copie de `assets/page.html`.