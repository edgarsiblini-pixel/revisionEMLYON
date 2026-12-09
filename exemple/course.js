window.COURSE = {
  id: "exemple-budget",
  title: "Exemple : le budget",
  intro: `<p>Voici un cours d'exemple pour essayer le skill. Les scènes sont des <strong>cas fictifs</strong>. Les personnages et les chiffres sont inventés.</p>
<table><tr><th>Leçon</th><th>Objectif</th><th>Notions</th></tr>
<tr><td>1. Prévoir ses dépenses</td><td>À la fin, tu sauras construire un budget simple et mesurer l'écart avec la réalité.</td><td>Budget, écart</td></tr></table>`,
  lessons: [{
    title: "Prévoir ses dépenses avec un budget",
    story: "Inès est étudiante à Lyon. Elle reçoit 900 € par mois et se demande où part son argent.",
    html: `<div class="callout"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-target"/></svg>Au programme</span>
  <p><strong>Objectif.</strong> À la fin de cette leçon, tu sauras construire un budget simple et mesurer l'écart avec la réalité.</p>
  <ol><li>Le budget</li><li>L'écart</li></ol>
</div>
<h3>Le budget</h3>
<p>Chaque mois, de l'argent entre sur ton compte et de l'argent en sort. Sans plan, tu découvres à la fin du mois qu'il ne t'en reste plus.</p>
<p>Le <strong>budget</strong> sert justement à éviter cette mauvaise surprise. C'est un plan chiffré. Il indique les <strong>recettes</strong> prévues, c'est-à-dire l'argent qui entre. Il indique aussi les <strong>dépenses</strong> prévues, c'est-à-dire l'argent qui sort.</p>
<p>Tout cela porte sur une <strong>période</strong> donnée, par exemple un mois.</p>
<div class="callout"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-idea"/></svg>À retenir</span><p>Un budget est une <strong>prévision</strong> chiffrée. Elle porte toujours sur une <strong>période</strong>.</p></div>
<div class="callout exemple"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>Cas fictif</span>
  <p><strong>La scène.</strong> <em>Samedi matin, Inès ouvre l'appli de sa banque dans sa chambre d'étudiante à Lyon. Son loyer de mars vient d'être prélevé. Elle se demande combien il lui restera pour le reste du mois.</em></p>
  <p><strong>Ce qui se passe.</strong></p>
  <ol>
    <li><em>Elle note d'abord ses recettes prévues. Elle recevra 900 € ce mois-ci.</em></li>
    <li><em>Elle note ensuite ses dépenses prévues. Le loyer coûte 450 €, les courses 200 €, le transport 40 € et les sorties 100 €. Cela fait 790 € au total.</em></li>
    <li><em>Elle calcule enfin ce qui lui reste. Elle fait 900 − 790 et trouve 110 €.</em></li>
  </ol>
  <p><strong>Lien avec la notion.</strong> <em>Tous ces montants sont prévus. Ils concernent une période précise, le mois de mars. Inès vient donc bien de construire un budget.</em></p>
</div>
<div class="callout attention"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-alert"/></svg>Attention</span><p>Un budget ne décrit pas ce qui s'est passé. Il décrit ce que tu <strong>prévois</strong>. Ce qui s'est vraiment passé s'appelle le <strong>réel</strong>.</p></div>
<div class="schema"><div class="box">Prévoir</div><div class="arrow">→</div><div class="box cle">Budget</div><div class="arrow">→</div><div class="box">Comparer au réel</div></div>
<h3>L'écart</h3>
<p>Une fois le mois terminé, tu compares ton budget à la réalité. La différence entre les deux s'appelle l'<strong>écart</strong>.</p>
<p>Pour la calculer, tu retranches ce que tu avais prévu à ce que tu as réellement dépensé.</p>
<p><strong>écart = réel − prévu</strong></p>
<p>Si l'écart est <strong>positif</strong> sur une dépense, tu as dépensé plus que prévu. S'il est <strong>négatif</strong>, tu as dépensé moins que prévu.</p>
<div class="callout exemple"><span class="lbl"><svg class="ico" aria-hidden="true"><use href="#i-pin"/></svg>Cas fictif</span>
  <p><strong>La scène.</strong> <em>Dimanche 31 mars, à 22 h, Inès range ses tickets de caisse sur la table de la cuisine. Elle additionne ses courses du mois et trouve 230 €. Elle en avait prévu 200 €.</em></p>
  <p><strong>Ce qui se passe.</strong></p>
  <ol>
    <li><em>Le réel s'élève à 230 €. Le prévu était de 200 €.</em></li>
    <li><em>Elle calcule l'écart. Elle fait 230 − 200 et trouve +30 €.</em></li>
  </ol>
  <p><strong>Lien avec la notion.</strong> <em>L'écart est positif sur une dépense. Inès a donc dépensé 30 € de plus que prévu.</em></p>
</div>
<details class="plus"><summary>Pour aller plus loin <span class="tag-hc">Hors cours</span></summary>
  <div class="more">
    <p>En gestion, on ajoute souvent un avis à l'écart. Il est <strong>favorable</strong> quand il améliore le résultat. Il est <strong>défavorable</strong> dans le cas contraire.</p>
    <p>Le signe + ou − ne suffit donc pas pour juger. Un écart de +30 € sur une <strong>dépense</strong> est défavorable, car tu as dépensé davantage. Le même +30 € sur une <strong>recette</strong> est favorable, car tu as gagné davantage.</p>
    <p><em>Source : Office québécois de la langue française, Grand dictionnaire terminologique, fiches « écart favorable » et « écart défavorable ».</em></p>
  </div>
</details>
<div class="recap"><table><tr><th>Notion</th><th>En une phrase</th></tr><tr><td>Budget</td><td>C'est un plan chiffré des recettes et des dépenses prévues sur une période.</td></tr><tr><td>Écart</td><td>C'est le réel moins le prévu.</td></tr></table></div>`,
    notions: [
      {name: "Budget", questions: [
        {type: "cours", q: "Un budget est…", good: "un plan chiffré de ce qu'on prévoit", bad: ["un relevé chiffré de ce qui s'est passé", "une simple liste de souhaits sans chiffres"], why: "Un budget est chiffré. Il porte aussi sur l'avenir."},
        {type: "cas", q: "Lundi soir, Karim, apprenti plombier, note dans son carnet : 60 € d'essence et 120 € de courses pour le mois d'avril. Il a établi…", good: "un budget pour le mois d'avril", bad: ["un bilan de ses dépenses d'avril", "un inventaire des achats d'avril"], why: "Il chiffre des dépenses à venir pour une période précise. C'est donc un budget."},
        {type: "cours", q: "Quel élément un budget doit-il toujours avoir ?", good: "une période précise, comme un mois", bad: ["un montant total supérieur à 1 000 €", "un nom de banque ou d'entreprise"], why: "Des montants prévus n'ont de sens que pour une période donnée."}
      ]},
      {name: "Écart", questions: [
        {type: "cours", q: "L'écart se calcule…", good: "réel moins prévu", bad: ["prévu moins réel", "réel plus prévu"], why: "La formule du cours retranche le prévu au réel."},
        {type: "cas", q: "Karim avait prévu 60 € d'essence en avril. À la pompe, il a payé 30 €, puis 22 €. L'écart vaut…", good: "−8 €", bad: ["+8 €", "112 €"], why: "Le réel vaut 30 + 22, soit 52 €. L'écart vaut donc 52 − 60, soit −8 €."},
        {type: "cas", q: "Karim obtient un écart de −8 € sur son essence. Il a…", good: "dépensé moins que prévu", bad: ["dépensé plus que prévu", "dépensé exactement le prévu"], why: "Un écart négatif sur une dépense veut dire que tu as dépensé moins que prévu."}
      ]}
    ]
  }],
  exam: {
    format: "Rédaction courte, 20 minutes, papier",
    minutes: 20,
    statement: "<p><strong>Cas fictif.</strong> En mars, Sofia, étudiante à Nantes, avait prévu 120 € de sorties. En fin de mois, ses tickets et ses paiements par carte montrent 145 € dépensés.</p>",
    questions: [
      {q: "Définir un budget.", points: 8, answer: "<p>Un budget est un plan chiffré des recettes et des dépenses prévues sur une période donnée.</p>", grid: ["plan chiffré", "prévu (avenir)", "période donnée"]},
      {q: "Calculer l'écart sur les sorties de Sofia et l'interpréter.", points: 12, answer: "<p>L'écart vaut réel moins prévu, donc 145 − 120, soit +25 €. Sofia a dépensé 25 € de plus que prévu.</p>", grid: ["formule réel − prévu", "résultat +25 €", "interprétation : dépense supérieure au prévu"]}
    ]
  }
};
