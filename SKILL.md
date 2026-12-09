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
- Fil rouge facultatif. Si la matière s'y prête (gestion, marketing, droit, stratégie…), choisir un cas unique qui avance à chaque leçon : de préférence un cas réel tiré du cours, sinon une situation réaliste annoncée comme telle (règles de la section « Exemples »). Si elle est technique ou procédurale (Excel, maths, comptabilité…), ne pas en créer : utiliser un exemple court et concret par notion. Dans ce cas, laisser `intro` sobre (objectif et plan) et `story` vide.
- Si l'examen est proche, proposer un découpage du temps dans la réponse finale.

## 3. Écrire course.js
Format exact (HTML autorisé dans `intro`, `story`, `html`, `statement`, `answer`) :

```js
window.COURSE = {
  id: "negociation",            // stable : sert à retenir la progression
  title: "Négociation",
  intro: "<p>Le fil rouge (situation réaliste)…</p>",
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
5. **Un exemple réel**, écrit selon la section « Exemples » : situation, étapes, lien avec la notion.
6. **L'erreur fréquente** : la confusion classique, et pourquoi elle est fausse.
7. **À retenir** : l'essentiel en 1 à 3 lignes.

Mise en forme obligatoire (HTML). Le moteur fournit déjà les styles : utiliser ces classes, sans couleur en dur.
- Notions importantes, définitions et mots-clés en **gras** (`<strong>`).
- Les exemples en *italique* (`<em>`), dans un encadré « Exemple » structuré (voir « Exemples »).
- Sous-titres `<h3>` par notion (rouge emlyon automatique), paragraphes de 3 lignes maximum, listes et tableaux plutôt que blocs de texte. Les tableaux ont un en-tête rouge foncé et des lignes alternées automatiques.
- Encadrés, avec un libellé court en tête :
  - `<div class="callout"><span class="lbl">À retenir</span><p>…</p></div>`
  - Exemple : voir le modèle de la section « Exemples ».
  - `<div class="callout attention"><span class="lbl">Attention</span><p>…</p></div>`
- Contenu visuel dans chaque leçon : au moins un élément parmi tableau comparatif, schéma ou formule mise en valeur. Schéma d'étapes ou de cycle : `<div class="schema"><div class="box">Étape 1</div><div class="arrow">→</div><div class="box cle">Notion clé</div>…</div>`. Un schéma est préféré à un paragraphe quand il montre un lien entre notions. Pour un schéma plus complexe, SVG en ligne avec `var(--acc)`, `var(--line)`, `var(--arrow)`.
- Un court récapitulatif en fin de leçon, dans `<div class="recap">` : tableau « notion / en une phrase ».

Couleurs : charte emlyon business school, déjà codée dans les variables du moteur (`page.html`), pour les leçons comme pour les quiz, en mode clair et sombre. Le rouge emlyon (`--acc`, approximation `#B3202D` car le code officiel n'est pas publié en ligne) sert de couleur d'accent ; les neutres sont chauds, l'ambre sert uniquement aux encadrés « Attention » et les bonnes réponses restent en vert.
- Dans le contenu, ne jamais écrire de code couleur : utiliser les classes ci-dessus ou les variables `var(--acc)`, `var(--ink)`, `var(--mute)`, `var(--line)`, `var(--soft)`. Cela garantit la cohérence et le mode sombre.
- Si l'utilisateur fournit les codes officiels d'emlyon ou une autre charte, changer uniquement les variables des lignes `:root` de la copie de `page.html` (clair et sombre).
- Une couleur = un rôle, le même dans toutes les leçons. Jamais de néon, de rouge vif ni d'autre teinte.

Le niveau de détail suit le cours : tout ce qu'un support précise (formules, critères, étapes, noms, chiffres) figure dans la leçon. Rien d'extérieur au cours, sauf un cas réel vérifié (voir « Exemples ») : il illustre une notion, il n'ajoute rien au programme.

### Exemples : de vrais cas, clairs et aérés
Un bon exemple fait comprendre la notion à quelqu'un qui la découvre. Il illustre **une seule notion**, celle qui vient d'être expliquée.

**Choix du cas**, dans cet ordre :
1. Un **cas réel présent dans les supports du cours** : nom, situation et chiffres tels qu'ils sont donnés.
2. Sinon un **cas réel connu**, trouvé par recherche web et vérifié, avec sa source citée en fin d'exemple (« Source : … »). Jamais de mémoire.
3. Sinon une **situation réaliste** de la vie courante ou d'entreprise, annoncée par le libellé « Situation réaliste ». Ne jamais la présenter comme un fait réel.

Un chiffre ou un fait qu'on ne peut pas vérifier ne se présente pas comme réel.

**Coïncidence avec le cours :**
- L'exemple n'emploie que des termes déjà définis dans la leçon.
- Chaque étape de l'exemple renvoie à un élément précis de la définition.
- Les chiffres sont simples (arrondis, calculables de tête) et cohérents : refaire chaque calcul.

**Modèle (encadré aéré, une idée par bloc) :**
```html
<div class="callout exemple"><span class="lbl">Exemple</span>
  <p><strong>Situation.</strong> <em>Deux phrases au plus : qui, quoi, combien.</em></p>
  <p><strong>Ce qu'on fait.</strong></p>
  <ol><li><em>Étape 1, reliée à la définition.</em></li><li><em>Étape 2.</em></li></ol>
  <p><strong>Lien avec la notion.</strong> <em>Ce que l'exemple montre, en une phrase.</em></p>
</div>
```
Pour une situation inventée, remplacer « Situation. » par « Situation réaliste. ».

**Formulation :**
- Phrases de 20 mots au plus, une idée par phrase, sujet puis verbe, voix active.
- Un nom ou une personne précise (« Inès », « Decathlon ») plutôt que « une entreprise » ou « un client ».
- Unités toujours écrites (€, %, jours), collées au nombre par une espace insécable (caractère U+00A0, pas `&nbsp;` : les quiz affichent le texte brut). Pas de sigle sans développement, pas de jargon non défini.
- Cinq étapes au plus, aucun paragraphe de plus de 3 lignes.

**Questions de type `cas` :** une situation de même nature mais différente de l'exemple de la leçon, pour vérifier que la notion est comprise et pas l'exemple retenu par cœur.

### Quiz et examen
- Chaque notion de l'inventaire figure dans une leçon ET dans au moins un quiz.
- Au moins 3 questions par notion, dont au moins un mini-cas (`type: "cas"`) où il faut appliquer la notion à une situation.
- `why` explique la raison en une ou deux phrases ; répéter la bonne réponse n'apprend rien.
- Mauvaises réponses plausibles (confusions fréquentes), de longueur proche de la bonne, pour qu'on ne devine pas à la forme.
- Toute question trouve sa réponse dans la leçon.
- Rien de superflu : chaque phrase d'une leçon et chaque question sert une notion de l'inventaire. Supprimer le reste.
- L'examen blanc reprend le format réel, mobilise plusieurs leçons et totalise 20 points. Pour un examen en QCM, ajouter à la place `qcm: [questions au même format que les quiz]`.

## 4. Confier les exemples à un sous-agent
Avant la relecture générale, lancer un sous-agent « exemples » (outil Agent), seul responsable des exemples. Lui donner les supports d'origine, `inventaire.md`, `course.js` (leçons rédigées, exemples provisoires) et la section « Exemples » de ce skill. Sa mission : pour chaque notion, écrire ou réécrire l'exemple et les questions `cas`, directement dans `course.js`, en contrôlant 5 points :
1. **Vrai cas** : la source du cas est indiquée (cours, lien web, ou « situation réaliste »). Rien d'inventé n'est présenté comme réel.
2. **Coïncidence** : chaque étape renvoie à un élément précis de la définition ; aucun terme non enseigné avant ; tous les calculs refaits et justes.
3. **Clarté pour un novice** : relire la notion et son exemple comme quelqu'un qui découvre le sujet. Lister chaque mot ou saut de raisonnement non expliqué. Si c'est la notion qui est floue, corriger aussi la leçon.
4. **Aération et formulation** : modèle Situation / Ce qu'on fait / Lien avec la notion respecté, phrases courtes, aucun bloc de plus de 3 lignes.
5. **Variété** : pas deux exemples consécutifs dans le même contexte (sauf fil rouge), questions `cas` différentes des exemples de la leçon.
Il rend un rapport court : exemples réécrits, source de chaque cas, corrections faites dans les leçons. Si aucun outil de sous-agent n'est disponible, faire cette passe soi-même, séparée de la rédaction, avec la même liste.

## 5. Faire vérifier le contenu par un sous-agent
Avant d'assembler, lancer un sous-agent relecteur (outil Agent) qui n'a pas vu la rédaction. Lui donner les supports d'origine, `inventaire.md` et `course.js`, et lui demander un rapport court sur 5 points :
1. **Fidélité** : chaque leçon synthétise correctement le cours, sans erreur ni ajout extérieur au cours.
2. **Couverture** : aucune notion utile du cours n'est absente des leçons ou des quiz.
3. **Utilité** : les notions enseignées servent l'examen ; lister tout élément superflu (contenu, question, exemple).
4. **Pédagogie** : un débutant comprend chaque leçon sans autre source ; lister les passages obscurs, trop courts ou sautés, les notions expliquées sans exemple, et les exemples qui ne collent pas à leur notion.
5. **Forme** : exemples en italique et structurés (Situation / Ce qu'on fait / Lien avec la notion), notions en gras, au moins un élément visuel par leçon, encadrés « À retenir » et « Attention » présents, classes du moteur utilisées, aucune couleur en dur.
Corriger chaque écart signalé dans `course.js`, puis relancer la vérification si les corrections sont importantes. Si aucun outil de sous-agent n'est disponible, faire cette relecture soi-même en suivant les mêmes 5 points.

## 6. Assembler et tester
```bash
python3 <skill>/scripts/build.py course.js index.html
python3 <skill>/scripts/test_course.py index.html
```
Le test joue tout le parcours dans un navigateur (installer `playwright` si besoin). Corriger chaque ERREUR, examiner chaque AVERTISSEMENT. Ouvrir ensuite une leçon dans le navigateur et vérifier visuellement que gras, italique, tableaux, schémas, encadrés et couleurs s'affichent correctement et restent lisibles. Puis relire `inventaire.md` et vérifier notion par notion qu'aucune ne manque.

## 7. Livrer
Publier `index.html` comme artefact si c'est possible, sinon envoyer le fichier. Répondre en quelques lignes : le lien ou le fichier, le nombre de leçons et de notions, les notions écartées comme non utiles, les sources des cas réels utilisés, les points incertains du cours, et par où commencer.

## Règles du moteur (déjà codées)
- 2 bonnes réponses par notion ; après une erreur, une autre question de la même notion revient.
- Leçon suivante bloquée tant que le quiz n'est pas validé.
- Rappels cumulés : jusqu'à 3 notions ratées auparavant reviennent dans les quiz suivants.
- Examen blanc débloqué à la fin, avec chrono, corrigé et grille d'auto-notation.
- Bilan des points faibles, classé par nombre d'erreurs.
- Barre de progression fixe sur le côté droit : pourcentage de lecture de la leçon affichée (ou de l'examen et du bilan), avec son libellé.
- Animations GSAP discrètes : apparition douce des sections et des questions, rebond de la bonne réponse, secousse de la mauvaise, pastille de notion qui se remplit, déverrouillage de l'étape suivante. Elles sont désactivées automatiquement si l'utilisateur a demandé de réduire les animations. GSAP n'est pas stocké dans le skill : `build.py` le télécharge avec npm à la première construction, puis l'intègre à la page (un seul fichier, aucun réseau nécessaire pour la lire). Sans réseau, la page est construite sans animations et reste fonctionnelle ; le signaler à l'utilisateur.

Si l'utilisateur demande un autre réglage, modifier une copie de `assets/page.html`.