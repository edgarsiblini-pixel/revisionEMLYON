window.COURSE = {
  id: "exemple-budget",
  title: "Exemple : le budget",
  intro: "<p>Cours d'exemple pour essayer le skill. Les exemples sont des <strong>situations réalistes</strong> de la vie d'étudiant : elles sont annoncées comme telles et ne prétendent pas être des faits réels.</p>",
  lessons: [{
    title: "Prévoir ses dépenses avec un budget",
    story: "Inès est étudiante. Elle reçoit 900 € par mois et se demande où part son argent.",
    html: `<h3>Le budget</h3>
<p>Chaque mois, de l'argent entre et de l'argent sort. Sans plan, on découvre à la fin du mois qu'il n'en reste plus. Le <strong>budget</strong> sert à éviter cette surprise.</p>
<p>Un <strong>budget</strong> est un plan chiffré des <strong>recettes</strong> (l'argent qui entre) et des <strong>dépenses</strong> (l'argent qui sort) prévues sur une <strong>période</strong> donnée.</p>
<div class="callout"><span class="lbl">À retenir</span><p>Budget = <strong>prévision</strong> chiffrée, sur une <strong>période</strong>.</p></div>
<div class="callout exemple"><span class="lbl">Exemple</span>
  <p><strong>Situation réaliste.</strong> <em>Inès reçoit 900 € par mois. Elle prépare son budget de mars.</em></p>
  <p><strong>Ce qu'on fait.</strong></p>
  <ol>
    <li><em>Elle note ses recettes prévues : 900 €.</em></li>
    <li><em>Elle note ses dépenses prévues : loyer 450 €, courses 200 €, transport 40 €, sorties 100 €. Total : 790 €.</em></li>
    <li><em>Elle calcule ce qui reste : 900 − 790 = 110 €.</em></li>
  </ol>
  <p><strong>Lien avec la notion.</strong> <em>Tous les montants sont prévus, pour une période précise : le mois de mars. C'est bien un budget.</em></p>
</div>
<div class="callout attention"><span class="lbl">Attention</span><p>Un budget ne décrit pas ce qui s'est passé. Il décrit ce qu'on <strong>prévoit</strong>. Le relevé de ce qui s'est passé s'appelle le <strong>réel</strong>.</p></div>
<div class="schema"><div class="box">Prévoir</div><div class="arrow">→</div><div class="box cle">Budget</div><div class="arrow">→</div><div class="box">Comparer au réel</div></div>
<h3>L'écart</h3>
<p>Une fois le mois passé, on compare le budget au réel. La différence s'appelle l'<strong>écart</strong>.</p>
<p><strong>écart = réel − prévu</strong></p>
<p>Un écart <strong>positif</strong> sur une dépense signifie qu'on a dépensé plus que prévu.</p>
<div class="callout exemple"><span class="lbl">Exemple</span>
  <p><strong>Situation réaliste.</strong> <em>En fin de mars, Inès relève ses courses réelles : 230 €. Elle avait prévu 200 €.</em></p>
  <p><strong>Ce qu'on fait.</strong></p>
  <ol>
    <li><em>Réel : 230 €. Prévu : 200 €.</em></li>
    <li><em>Écart = 230 − 200 = +30 €.</em></li>
  </ol>
  <p><strong>Lien avec la notion.</strong> <em>L'écart est positif sur une dépense : Inès a dépensé 30 € de plus que prévu.</em></p>
</div>
<div class="recap"><table><tr><th>Notion</th><th>En une phrase</th></tr><tr><td>Budget</td><td>Plan chiffré des recettes et dépenses prévues sur une période</td></tr><tr><td>Écart</td><td>Réel moins prévu</td></tr></table></div>`,
    notions: [
      {name: "Budget", questions: [
        {type: "cours", q: "Un budget est…", good: "un plan chiffré de ce qu'on prévoit", bad: ["un relevé chiffré de ce qui s'est passé", "une simple liste de souhaits sans chiffres"], why: "Il est chiffré et il porte sur l'avenir."},
        {type: "cas", q: "Karim note qu'il prévoit 60 € d'essence et 120 € de courses pour avril. Il a établi…", good: "un budget pour le mois d'avril", bad: ["un bilan de ses dépenses d'avril", "un inventaire des achats d'avril"], why: "Il chiffre des dépenses à venir sur une période : c'est un budget."},
        {type: "cours", q: "Quel élément un budget doit-il toujours avoir ?", good: "une période précise, comme un mois", bad: ["un montant total supérieur à 1 000 €", "un nom de banque ou d'entreprise"], why: "Les montants prévus n'ont de sens que pour une période donnée."}
      ]},
      {name: "Écart", questions: [
        {type: "cours", q: "L'écart se calcule…", good: "réel moins prévu", bad: ["prévu moins réel", "réel plus prévu"], why: "La formule du cours est réel − prévu."},
        {type: "cas", q: "Karim avait prévu 60 € d'essence et en a dépensé 75 €. L'écart vaut…", good: "+15 €", bad: ["−15 €", "135 €"], why: "75 − 60 = +15."},
        {type: "cas", q: "Un écart de +15 € sur une dépense signifie que Karim a…", good: "dépensé plus que prévu", bad: ["dépensé moins que prévu", "dépensé exactement le prévu"], why: "Réel supérieur au prévu : la dépense dépasse le budget."}
      ]}
    ]
  }],
  exam: {
    format: "Rédaction courte, 20 minutes, papier",
    minutes: 20,
    statement: "<p><strong>Situation réaliste.</strong> Inès avait prévu 100 € de sorties en mars. Elle en a réellement dépensé 130 €.</p>",
    questions: [
      {q: "Définir un budget.", points: 8, answer: "<p>Plan chiffré des recettes et des dépenses prévues sur une période donnée.</p>", grid: ["plan chiffré", "prévu (avenir)", "période donnée"]},
      {q: "Calculer l'écart sur les sorties et l'interpréter.", points: 12, answer: "<p>Écart = réel − prévu = 130 − 100 = +30 €. Inès a dépensé 30 € de plus que prévu.</p>", grid: ["formule réel − prévu", "résultat +30 €", "interprétation : dépense supérieure au prévu"]}
    ]
  }
};
