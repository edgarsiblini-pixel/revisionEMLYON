window.COURSE = {
  id: "exemple-budget",
  title: "Exemple : le budget",
  intro: `<p>Cours d'exemple pour essayer le skill. Les scènes sont des <strong>cas fictifs</strong> : personnages et chiffres sont inventés.</p>
<table><tr><th>Leçon</th><th>Objectif</th><th>Notions</th></tr>
<tr><td>1. Prévoir ses dépenses</td><td>À la fin, tu sauras construire un budget simple et mesurer l'écart avec la réalité.</td><td>Budget, écart</td></tr></table>`,
  lessons: [{
    title: "Prévoir ses dépenses avec un budget",
    story: "Inès est étudiante à Lyon. Elle reçoit 900 € par mois et se demande où part son argent.",
    html: `<div class="callout"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-target"/></svg>Au programme</span>
  <p><strong>Objectif :</strong> savoir construire un budget simple et mesurer l'écart avec la réalité.</p>
  <ol><li>Le budget</li><li>L'écart</li></ol>
</div>
<h3>Le budget</h3>
<p>Chaque mois, de l'argent entre et de l'argent sort. Sans plan, on découvre à la fin du mois qu'il n'en reste plus. Le <strong>budget</strong> sert à éviter cette surprise.</p>
<p>Un <strong>budget</strong> est un plan chiffré des <strong>recettes</strong> (l'argent qui entre) et des <strong>dépenses</strong> (l'argent qui sort) prévues sur une <strong>période</strong> donnée.</p>
<div class="callout"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-idea"/></svg>À retenir</span><p>Budget = <strong>prévision</strong> chiffrée, sur une <strong>période</strong>.</p></div>
<div class="callout exemple"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>Cas fictif</span>
  <p><strong>La scène.</strong> <em>Samedi matin, Inès ouvre l'appli de sa banque, dans sa chambre d'étudiante à Lyon. Son loyer de mars vient d'être prélevé. Elle veut savoir combien il lui restera pour le reste du mois.</em></p>
  <p><strong>Ce qui se passe.</strong></p>
  <ol>
    <li><em>Elle note ses recettes prévues : 900 €.</em></li>
    <li><em>Elle note ses dépenses prévues : loyer 450 €, courses 200 €, transport 40 €, sorties 100 €. Total : 790 €.</em></li>
    <li><em>Elle calcule ce qui reste : 900 − 790 = 110 €.</em></li>
  </ol>
  <p><strong>Lien avec la notion.</strong> <em>Tous les montants sont prévus, pour une période précise : le mois de mars. C'est bien un budget.</em></p>
</div>
<div class="callout attention"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-alert"/></svg>Attention</span><p>Un budget ne décrit pas ce qui s'est passé. Il décrit ce qu'on <strong>prévoit</strong>. Le relevé de ce qui s'est passé s'appelle le <strong>réel</strong>.</p></div>
<div class="schema"><div class="box">Prévoir</div><div class="arrow">→</div><div class="box cle">Budget</div><div class="arrow">→</div><div class="box">Comparer au réel</div></div>
<h3>L'écart</h3>
<p>Une fois le mois passé, on compare le budget au réel. La différence s'appelle l'<strong>écart</strong>.</p>
<p><strong>écart = réel − prévu</strong></p>
<p>Un écart <strong>positif</strong> sur une dépense signifie qu'on a dépensé plus que prévu. Un écart <strong>négatif</strong> signifie l'inverse : on a dépensé moins que prévu.</p>
<div class="callout exemple"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>Cas fictif</span>
  <p><strong>La scène.</strong> <em>Dimanche 31 mars, 22 h. Inès range ses tickets de caisse sur la table de la cuisine. Elle additionne ses courses du mois : 230 €. Elle en avait prévu 200 €.</em></p>
  <p><strong>Ce qui se passe.</strong></p>
  <ol>
    <li><em>Réel : 230 €. Prévu : 200 €.</em></li>
    <li><em>Écart = 230 − 200 = +30 €.</em></li>
  </ol>
  <p><strong>Lien avec la notion.</strong> <em>L'écart est positif sur une dépense : Inès a dépensé 30 € de plus que prévu.</em></p>
</div>
<details class="plus"><summary>Pour aller plus loin <span class="tag-hc">Hors cours</span></summary>
  <div class="more">
    <p>En gestion, on ajoute souvent un avis à l'écart : <strong>favorable</strong> s'il améliore le résultat, <strong>défavorable</strong> sinon.</p>
    <p>Le signe + ou − ne suffit donc pas. Un écart de +30 € sur une <strong>dépense</strong> est défavorable : on a dépensé plus. Le même +30 € sur une <strong>recette</strong> est favorable : on a gagné plus.</p>
    <p><em>Source : Office québécois de la langue française, Grand dictionnaire terminologique, fiches « écart favorable » et « écart défavorable ».</em></p>
  </div>
</details>
<div class="recap"><table><tr><th>Notion</th><th>En une phrase</th></tr><tr><td>Budget</td><td>Plan chiffré des recettes et dépenses prévues sur une période</td></tr><tr><td>Écart</td><td>Réel moins prévu</td></tr></table></div>`,
    notions: [
      {name: "Budget", questions: [
        {type: "cours", q: "Un budget est…", good: "un plan chiffré de ce qu'on prévoit", bad: ["un relevé chiffré de ce qui s'est passé", "une simple liste de souhaits sans chiffres"], why: "Il est chiffré et il porte sur l'avenir."},
        {type: "cas", q: "Lundi soir, Karim, apprenti plombier, note dans son carnet : 60 € d'essence et 120 € de courses pour le mois d'avril. Il a établi…", good: "un budget pour le mois d'avril", bad: ["un bilan de ses dépenses d'avril", "un inventaire des achats d'avril"], why: "Il chiffre des dépenses à venir sur une période : c'est un budget."},
        {type: "cours", q: "Quel élément un budget doit-il toujours avoir ?", good: "une période précise, comme un mois", bad: ["un montant total supérieur à 1 000 €", "un nom de banque ou d'entreprise"], why: "Les montants prévus n'ont de sens que pour une période donnée."}
      ]},
      {name: "Écart", questions: [
        {type: "cours", q: "L'écart se calcule…", good: "réel moins prévu", bad: ["prévu moins réel", "réel plus prévu"], why: "La formule du cours est réel − prévu."},
        {type: "cas", q: "Karim avait prévu 60 € d'essence en avril. À la pompe, il a payé 30 €, puis 22 €. L'écart vaut…", good: "−8 €", bad: ["+8 €", "112 €"], why: "Réel : 30 + 22 = 52 €. Écart : 52 − 60 = −8 €."},
        {type: "cas", q: "Karim obtient un écart de −8 € sur son essence. Il a…", good: "dépensé moins que prévu", bad: ["dépensé plus que prévu", "dépensé exactement le prévu"], why: "Un écart négatif sur une dépense veut dire : moins que prévu."}
      ]}
    ]
  }],
  exam: {
    format: "Rédaction courte, 20 minutes, papier",
    minutes: 20,
    statement: "<p><strong>Cas fictif.</strong> En mars, Sofia, étudiante à Nantes, avait prévu 120 € de sorties. En fin de mois, ses tickets et ses paiements par carte montrent 145 € dépensés.</p>",
    questions: [
      {q: "Définir un budget.", points: 8, answer: "<p>Plan chiffré des recettes et des dépenses prévues sur une période donnée.</p>", grid: ["plan chiffré", "prévu (avenir)", "période donnée"]},
      {q: "Calculer l'écart sur les sorties de Sofia et l'interpréter.", points: 12, answer: "<p>Écart = réel − prévu = 145 − 120 = +25 €. Sofia a dépensé 25 € de plus que prévu.</p>", grid: ["formule réel − prévu", "résultat +25 €", "interprétation : dépense supérieure au prévu"]}
    ]
  }
};
