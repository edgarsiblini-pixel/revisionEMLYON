---
name: revisionEMLYON
description: Transforme des supports de cours en parcours interactif (leçon, quiz, leçon suivante) avec examen blanc. À utiliser pour apprendre, réviser ou préparer un examen à partir d'un cours.
---

# Parcours de révision interactif

Produire une page à scroller : leçon 1, quiz, leçon 2, quiz… puis examen blanc et bilan.
L'utilisateur part souvent de zéro et ne veut rien taper : il lit et il clique.

Principe : **d'abord organiser le cours de façon méthodique, ensuite l'expliquer en suivant cette organisation** à quelqu'un qui le découvre.

Le moteur est fourni (`assets/page.html`). N'écrire que le contenu, dans un fichier `course.js`.
Ne pas réécrire l'interface : c'est ce qui rend le résultat fiable et rapide.

## 1. Lire tout le cours
- Lire chaque fichier en entier. Ouvrir aussi les pages qui ne sont que des images (schémas, grilles) : leur contenu manque dans le texte extrait.
- Dresser l'inventaire des notions utiles pour comprendre le cours et réussir l'examen (fichier de travail `inventaire.md`). Écarter anecdotes, redites, exemples décoratifs et digressions ; les lister dans une section « Écartées » avec la raison, pour pouvoir les justifier.
- Relever dans les supports le format, la durée et la date de l'examen. S'ils sont absents, poser une seule question à ce sujet ; sans réponse, prévoir un examen rédigé sur étude de cas.
- Signaler à l'utilisateur ce qui est illisible, contradictoire ou absent. Ne pas combler avec des connaissances extérieures.

## 2. Organiser le cours (plan méthodique)
Avant d'écrire la moindre leçon, construire `plan.md`. C'est la colonne vertébrale du parcours : les leçons suivent ce plan, dans cet ordre.
1. Pour chaque notion de l'inventaire, noter :
   - son **type** : définition, mécanisme, méthode, formule ou classement ;
   - ses **prérequis** : les notions à connaître avant elle ;
   - sa **difficulté** : simple, ou **complexe** (abstraite, en plusieurs étapes, à formule, pleine d'exceptions, ou très technique).
2. Regrouper les notions par **thème**, avec une idée directrice par leçon et 4 à 8 notions par leçon.
3. Ordonner du plus simple au plus intégré (définir, comprendre, appliquer), en respectant les prérequis : **aucune notion n'est utilisée avant d'avoir été expliquée**. L'ordre des supports est un point de départ, pas une obligation : le réorganiser s'il gêne l'apprentissage, sans changer le contenu.
4. Donner à chaque leçon un **objectif** (« À la fin, tu sauras… ») et une progression : vue d'ensemble, notions dans l'ordre des prérequis, synthèse.
5. Marquer les notions **complexes** : elles recevront une flèche « Pour aller plus loin » (voir plus bas).
6. Vérifier le plan : pas de notion placée avant son prérequis, pas de notion orpheline, chaque leçon a un objectif, rien de superflu.

Le plan est montré en tête de la page : dans `intro`, un tableau « Leçon / Objectif / Notions ». Dans la réponse finale, indiquer ce qui a été réorganisé par rapport à l'ordre des supports.

**Univers fictif (fil rouge).** Si la matière s'y prête, créer un univers fictif unique (un personnage, un lieu, un enjeu) qui avance à chaque leçon et le présenter comme fictif. Sinon, prévoir une courte scène fictive par notion. Ne jamais présenter un récit inventé comme un fait réel.

Si l'examen est proche, proposer un découpage du temps dans la réponse finale.

## 3. Écrire course.js (en suivant le plan)
Format exact (HTML autorisé dans `intro`, `story`, `html`, `statement`, `answer`) :

```js
window.COURSE = {
  id: "negociation",            // stable : sert à retenir la progression
  title: "Négociation",
  intro: "<p>Objectif du cours…</p><table>… plan : Leçon / Objectif / Notions …</table>",
  lessons: [{
    title: "Qu'est-ce que négocier ?",
    story: "L'épisode du fil rouge (fictif)",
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
    statement: "<p>Énoncé du cas (fictif)…</p>",
    questions: [{q: "…", points: 5, answer: "<p>Corrigé…</p>", grid: ["critère attendu", "…"]}]
  }
};
```

### Style d'écriture : comme un professeur qui explique à voix haute
Le cours se lit comme un professeur qui parle à un élève, pas comme des notes de synthèse. Cette règle vaut pour les leçons, les exemples, les `why` des quiz, les corrigés et les blocs « Pour aller plus loin ».

- **Des vraies phrases.** Chaque idée tient dans une phrase complète, avec un sujet et un verbe, de 15 à 20 mots. Jamais de fragment sans verbe (« Budget : plan chiffré, prévu, sur une période »). On écrit plutôt : « Un budget est un plan chiffré. Il porte sur ce qu'on prévoit, pour une période précise. »
- **Point-virgule : jamais** dans le texte courant. On coupe en deux phrases.
- **Virgules : peu.** Une par phrase en moyenne, deux au maximum. Quand la phrase s'allonge ou accumule des incises, on la découpe au lieu d'empiler des virgules.
- **Deux-points : rares.** Pas dans le corps d'une phrase, pas pour introduire une définition. Ils restent possibles pour annoncer une formule ou une liste d'étapes, une fois par notion au plus. Les libellés d'encadré (« La scène. », « Ce qui se passe. ») s'écrivent avec un point.
- **Des paragraphes aérés.** Un paragraphe = une idée = deux ou trois phrases. On change de paragraphe (un `<p>` de plus) dès que l'idée change. Une ligne vide visuelle sépare toujours l'explication, la définition et l'exemple.
- **Un fil qui se suit.** Relier les phrases avec des mots simples : « Imagine d'abord… », « Concrètement… », « Autrement dit… », « Du coup… », « Ça veut dire que… ». Chaque nouvelle idée s'appuie sur la précédente.
- **Un ton humain.** S'adresser au lecteur en le tutoyant (« tu »), avec un ton chaleureux et simple. Poser parfois la question que se pose l'élève (« Pourquoi faire un budget ? ») puis y répondre. Pas de style télégraphique, pas de jargon non expliqué, pas de formule creuse.
- **Listes et tableaux avec mesure.** Une liste sert à de vraies étapes ou à des éléments à énumérer, et **chaque élément est une phrase complète**. Un tableau sert à comparer ou à résumer, jamais à remplacer l'explication.

Avant et après, pour la notion d'écart :
- À éviter : « Écart : différence réel − prévu ; positif si dépense supérieure ; négatif sinon. »
- À écrire : « Une fois le mois terminé, tu compares ton budget à la réalité. La différence s'appelle l'écart. Pour la calculer, tu retranches ce que tu avais prévu à ce que tu as réellement dépensé. »

Relecture obligatoire de chaque leçon : chercher les `;`, les phrases à plus de deux virgules, les `:` au milieu d'une phrase, les fragments sans verbe et les paragraphes de plus de trois phrases, puis les corriger.

### Leçons : expliquer comme à quelqu'un qui découvre le cours
Le champ `html` de chaque leçon est le cœur du parcours. Il doit permettre de comprendre sans aucune autre source. Le lecteur ne connaît rien du sujet.

Chaque leçon suit le plan : un encadré « Au programme » (l'objectif et la liste des notions), puis les notions **dans l'ordre du plan**, puis le récapitulatif.

Pour chaque notion, dans cet ordre :
1. **Pourquoi c'est important** : une ou deux phrases qui donnent envie de lire et situent la notion dans le cours.
2. **L'idée en une phrase simple**, sans jargon, avec une comparaison de la vie courante quand elle aide.
3. **La définition précise** du cours, où chaque terme technique est défini à sa première apparition.
4. **Le détail** : les éléments, étapes, types ou conditions, un par un, chacun expliqué en une ou deux phrases (pas une simple liste de mots).
5. **Un exemple immersif**, écrit selon la section « Exemples » : scène, étapes, lien avec la notion.
6. **L'erreur fréquente** : la confusion classique, et pourquoi elle est fausse.
7. **À retenir** : l'essentiel en 1 à 3 lignes.
8. **Pour aller plus loin** (seulement pour les notions marquées complexes) : une flèche dépliable sous la notion.

Mise en forme obligatoire (HTML). Le moteur fournit déjà les styles : utiliser ces classes, sans couleur en dur.
- Notions importantes, définitions et mots-clés en **gras** (`<strong>`).
- Les exemples en *italique* (`<em>`), dans un encadré « Exemple » structuré (voir « Exemples »).
- Sous-titres `<h3>` par notion (rouge emlyon automatique), paragraphes courts (2 à 3 phrases), tableaux pour comparer, listes pour de vraies étapes. Le texte suit la section « Style d'écriture ». Les tableaux ont un en-tête rouge foncé et des lignes alternées automatiques.
- Encadrés, avec un libellé court et son icône en tête :
  - `<div class="callout"><span class="lbl"><svg class="ico"><use href="#i-idea"/></svg>À retenir</span><p>…</p></div>`
  - `<div class="callout attention"><span class="lbl"><svg class="ico"><use href="#i-alert"/></svg>Attention</span><p>…</p></div>`
  - Exemple : voir le modèle de la section « Exemples ».
- Contenu visuel dans chaque leçon : au moins un élément parmi tableau comparatif, schéma ou formule mise en valeur. Schéma d'étapes ou de cycle : `<div class="schema"><div class="box">Étape 1</div><div class="arrow">→</div><div class="box cle">Notion clé</div>…</div>`. Un schéma est préféré à un paragraphe quand il montre un lien entre notions. Pour un schéma plus complexe, SVG en ligne avec `var(--acc)`, `var(--line)`, `var(--arrow)`.
- Un court récapitulatif en fin de leçon, dans `<div class="recap">` : tableau « notion / en une phrase ».

**Icônes et images, seulement quand elles aident** (repérer un type d'encadré, illustrer une scène, un lieu, un personnage, un objet) :
- Icônes intégrées au moteur, à insérer ainsi : `<svg class="ico" aria-hidden="true"><use href="#i-idea"/></svg>`. Identifiants disponibles : `i-idea`, `i-book`, `i-target`, `i-chart`, `i-coin`, `i-clock`, `i-user`, `i-users`, `i-search`, `i-flag`, `i-alert`, `i-check`, `i-info`, `i-pin`, `i-store`. Elles prennent la couleur du texte.
- Une icône par encadré ou par titre au plus, jamais en décoration répétée.
- Image : uniquement un schéma ou un graphique **présent dans les supports du cours**, ou un schéma dessiné en SVG en ligne. Jamais de lien vers un site extérieur (la page doit rester un seul fichier). Une image tirée d'un support s'intègre en `data:` (moins de 200 Ko), dans `<figure class="fig"><img alt="description" src="data:…"><figcaption>légende</figcaption></figure>`. Ne pas ajouter de photo de personne.

**Pour aller plus loin (flèche dépliable).** Sous chaque notion marquée complexe dans `plan.md`, ajouter :
```html
<details class="plus"><summary>Pour aller plus loin <span class="tag-hc">Hors cours</span></summary>
  <div class="more"><p>…</p></div>
</details>
```
- Le contenu peut venir d'ailleurs que du cours : autre explication, nuance, usage, point de vocabulaire, lien avec une notion voisine.
- Il reste exact : tout fait vérifiable est vérifié par recherche web, et la source est citée en fin de bloc (« Source : … »). Jamais de mémoire.
- Si le contenu ne vient pas des supports, garder l'étiquette `<span class="tag-hc">Hors cours</span>` ; sinon la retirer.
- Il n'est jamais nécessaire pour répondre à un quiz ou à l'examen.
- Un seul bloc par notion, 3 à 6 lignes, mêmes règles de clarté que le reste (phrases courtes, termes définis).

Couleurs : charte emlyon business school, déjà codée dans les variables du moteur (`page.html`), pour les leçons comme pour les quiz, en mode clair et sombre. Le rouge emlyon (`--acc`, approximation `#B3202D` car le code officiel n'est pas publié en ligne) sert de couleur d'accent ; les neutres sont chauds, l'ambre sert uniquement aux encadrés « Attention » et les bonnes réponses restent en vert.
- Dans le contenu, ne jamais écrire de code couleur : utiliser les classes ci-dessus ou les variables `var(--acc)`, `var(--ink)`, `var(--mute)`, `var(--line)`, `var(--soft)`. Cela garantit la cohérence et le mode sombre.
- Si l'utilisateur fournit les codes officiels d'emlyon ou une autre charte, changer uniquement les variables des lignes `:root` de la copie de `page.html` (clair et sombre).
- Une couleur = un rôle, le même dans toutes les leçons. Jamais de néon, de rouge vif ni d'autre teinte.

Le niveau de détail suit le cours : tout ce qu'un support précise (formules, critères, étapes, noms, chiffres) figure dans la leçon. Rien d'extérieur au cours dans le texte principal : les ajouts extérieurs sont réservés aux blocs « Pour aller plus loin ».

### Exemples : immersifs et fictifs
Un bon exemple fait comprendre la notion à quelqu'un qui la découvre, et lui donne l'impression de vivre la situation. Il illustre **une seule notion**, celle qui vient d'être expliquée.

**Le cas :**
- **Fictif de préférence**, réaliste et crédible, annoncé par le libellé « Cas fictif ». Un cas réel n'est utilisé que si le cours lui-même en fournit un, repris tel qu'il est donné.
- **Immersif** : un personnage précis, un lieu, un moment, un enjeu. Le lecteur se met à sa place : une scène courte avec une décision à prendre, pas une phrase abstraite.
- Les personnages et le décor reviennent d'une notion à l'autre quand un fil rouge existe.

**Coïncidence avec le cours :**
- L'exemple n'emploie que des termes déjà définis dans la leçon.
- Chaque étape de l'exemple renvoie à un élément précis de la définition.
- Les chiffres sont simples (arrondis, calculables de tête) et cohérents : refaire chaque calcul.

**Modèle (encadré aéré, une idée par bloc) :**
```html
<div class="callout exemple"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>Cas fictif</span>
  <p><strong>La scène.</strong> <em>Deux ou trois phrases : qui, où, quand, quel enjeu.</em></p>
  <p><strong>Ce qui se passe.</strong></p>
  <ol><li><em>Étape 1, reliée à la définition.</em></li><li><em>Étape 2.</em></li></ol>
  <p><strong>Lien avec la notion.</strong> <em>Ce que la scène montre, en une phrase.</em></p>
</div>
```

**Formulation :**
- Phrases de 20 mots au plus, une idée par phrase, sujet puis verbe, voix active. Mêmes règles de ponctuation que dans « Style d'écriture » : ni point-virgule, peu de virgules, deux-points rares.
- Un nom précis (« Inès », « la boulangerie Moreau ») plutôt que « une entreprise » ou « un client ».
- Unités toujours écrites (€, %, jours), collées au nombre par une espace insécable (caractère U+00A0, pas `&nbsp;` : les quiz affichent le texte brut). Pas de sigle sans développement, pas de jargon non défini.
- Cinq étapes au plus, aucun paragraphe de plus de 3 lignes.

**Questions d'application (type `cas`, quiz et examen blanc) : même type, données nouvelles.** Une question d'application reprend le **même type de problème** que l'exemple vu en leçon ou dans les supports (même notion, même méthode), mais avec **d'autres données**, pour vérifier que la notion est comprise et pas l'exemple retenu par cœur.
- Changer le personnage, le lieu, le contexte **et** tous les chiffres. Ne jamais reprendre un nombre, un nom ou un résultat de l'exemple de la leçon ou des supports.
- Éviter qu'on trouve la réponse en recopiant : la réponse ne figure ni dans la leçon ni dans les supports, il faut appliquer la méthode.
- Corser légèrement, sans sortir de ce qui a été enseigné : donner une donnée en plusieurs morceaux à additionner, ajouter une donnée inutile, présenter l'information dans un autre ordre, ou obtenir un résultat de signe opposé.
- Une progression douce : les premières questions d'une notion restent proches de l'exemple, les suivantes s'en éloignent davantage.

### Quiz et examen
- Chaque notion de l'inventaire figure dans une leçon ET dans au moins un quiz.
- Au moins 3 questions par notion, dont au moins un mini-cas (`type: "cas"`) où il faut appliquer la notion à une situation.
- `why` explique la raison en une ou deux vraies phrases, dans le style d'un professeur (voir « Style d'écriture »). Répéter la bonne réponse n'apprend rien.
- Mauvaises réponses plausibles (confusions fréquentes), de longueur proche de la bonne, pour qu'on ne devine pas à la forme.
- Toute question s'appuie sur ce qui est enseigné dans le texte principal de la leçon, jamais sur un bloc « Pour aller plus loin ». Elle ne doit pas pour autant reprendre ses exemples : voir « Questions d'application ».
- Rien de superflu : chaque phrase d'une leçon et chaque question sert une notion de l'inventaire. Supprimer le reste.
- L'examen blanc reprend le format réel, mobilise plusieurs leçons et totalise 20 points. Pour un examen en QCM, ajouter à la place `qcm: [questions au même format que les quiz]`.

## 4. Confier les exemples à un sous-agent
Avant la relecture générale, lancer un sous-agent « exemples » (outil Agent), seul responsable des exemples. Lui donner les supports d'origine, `inventaire.md`, `plan.md`, `course.js` (leçons rédigées, exemples provisoires) et la section « Exemples » de ce skill. Sa mission : pour chaque notion, écrire ou réécrire l'exemple et les questions `cas`, directement dans `course.js`, en contrôlant 5 points :
1. **Cas fictif immersif** : un personnage, un lieu, un enjeu ; annoncé « Cas fictif ». Un cas réel seulement s'il vient du cours.
2. **Coïncidence** : chaque étape renvoie à un élément précis de la définition ; aucun terme non enseigné avant ; tous les calculs refaits et justes.
3. **Clarté pour un novice** : relire la notion et son exemple comme quelqu'un qui découvre le sujet. Lister chaque mot ou saut de raisonnement non expliqué. Si c'est la notion qui est floue, corriger aussi la leçon.
4. **Aération et formulation** : modèle La scène / Ce qui se passe / Lien avec la notion respecté, phrases courtes et complètes, ponctuation sobre (ni point-virgule, peu de virgules et de deux-points), aucun bloc de plus de 3 lignes, icône pertinente et unique.
5. **Données nouvelles** : chaque question `cas` (et chaque question de l'examen) est du même type que l'exemple de sa notion, mais sans aucun nom, chiffre ni résultat repris de la leçon ou des supports ; la réponse ne peut pas être recopiée ; la difficulté monte doucement ; pas deux scènes identiques d'affilée.
Il rend un rapport court : exemples réécrits, corrections faites dans les leçons. Si aucun outil de sous-agent n'est disponible, faire cette passe soi-même, séparée de la rédaction, avec la même liste.

## 5. Faire vérifier le contenu par un sous-agent
Avant d'assembler, lancer un sous-agent relecteur (outil Agent) qui n'a pas vu la rédaction. Lui donner les supports d'origine, `inventaire.md`, `plan.md` et `course.js`, et lui demander un rapport court sur 8 points :
1. **Fidélité** : chaque leçon synthétise correctement le cours, sans erreur ni ajout extérieur dans le texte principal (les blocs « Pour aller plus loin » sont exclus de ce point).
2. **Couverture** : aucune notion utile du cours n'est absente des leçons ou des quiz.
3. **Utilité** : les notions enseignées servent l'examen ; lister tout élément superflu (contenu, question, exemple).
4. **Organisation** : les leçons suivent `plan.md`, aucune notion n'est utilisée avant son prérequis, chaque leçon a son « Au programme » et son objectif, le plan figure dans `intro`.
5. **Pédagogie** : un débutant comprend chaque leçon sans autre source ; lister les passages obscurs, trop courts ou sautés, les notions expliquées sans exemple, les exemples qui ne collent pas à leur notion, et les questions d'application dont les données sont reprises de la leçon ou des supports.
6. **Compléments** : chaque notion complexe a sa flèche « Pour aller plus loin » ; le contenu est exact, sa source est citée pour tout fait vérifiable, l'étiquette « Hors cours » est présente quand il y a lieu, et aucun quiz n'en dépend.
7. **Forme** : exemples en italique et structurés (La scène / Ce qui se passe / Lien avec la notion), notions en gras, au moins un élément visuel par leçon, encadrés « À retenir » et « Attention » présents, icônes et images conformes aux règles, classes du moteur utilisées, aucune couleur en dur.
8. **Style** : le texte se lit comme celui d'un professeur. Relever chaque point-virgule, chaque phrase à plus de deux virgules, chaque deux-points au milieu d'une phrase, chaque fragment sans verbe, chaque paragraphe de plus de trois phrases, chaque passage télégraphique ou sec, et proposer la réécriture.
Corriger chaque écart signalé dans `course.js`, puis relancer la vérification si les corrections sont importantes. Si aucun outil de sous-agent n'est disponible, faire cette relecture soi-même en suivant les mêmes 8 points.

## 6. Assembler et tester
```bash
python3 <skill>/scripts/build.py course.js index.html
python3 <skill>/scripts/test_course.py index.html
```
Le test joue tout le parcours dans un navigateur (installer `playwright` si besoin). Corriger chaque ERREUR, examiner chaque AVERTISSEMENT. Ouvrir ensuite une leçon dans le navigateur et vérifier visuellement que gras, italique, tableaux, schémas, encadrés, icônes, flèches dépliables et couleurs s'affichent correctement et restent lisibles. Puis relire `inventaire.md` et `plan.md` et vérifier notion par notion qu'aucune ne manque.

## 7. Livrer
Publier `index.html` comme artefact si c'est possible, sinon envoyer le fichier. Répondre en quelques lignes : le lien ou le fichier, le nombre de leçons et de notions, ce qui a été réorganisé par rapport aux supports, les notions écartées comme non utiles, les sources des blocs « Pour aller plus loin », les points incertains du cours, et par où commencer.

## Règles du moteur (déjà codées)
- 2 bonnes réponses par notion ; après une erreur, une autre question de la même notion revient.
- Leçon suivante bloquée tant que le quiz n'est pas validé.
- Rappels cumulés : jusqu'à 3 notions ratées auparavant reviennent dans les quiz suivants.
- Examen blanc débloqué à la fin, avec chrono, corrigé et grille d'auto-notation.
- Bilan des points faibles, classé par nombre d'erreurs.
- Barre de progression fixe sur le côté droit : pourcentage de lecture de la leçon affichée (ou de l'examen et du bilan), avec son libellé.
- Flèches « Pour aller plus loin » : sections dépliables sous une notion, avec chevron qui pivote et ouverture animée.
- Animations GSAP discrètes : apparition douce des sections et des questions, rebond de la bonne réponse, secousse de la mauvaise, pastille de notion qui se remplit, déverrouillage de l'étape suivante. Elles sont désactivées automatiquement si l'utilisateur a demandé de réduire les animations. GSAP n'est pas stocké dans le skill : `build.py` le télécharge avec npm à la première construction, puis l'intègre à la page (un seul fichier, aucun réseau nécessaire pour la lire). Sans réseau, la page est construite sans animations et reste fonctionnelle ; le signaler à l'utilisateur.

Si l'utilisateur demande un autre réglage, modifier une copie de `assets/page.html`.
