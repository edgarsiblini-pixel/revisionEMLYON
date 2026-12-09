window.COURSE = {
  id: "exemple-budget",
  title: "Exemple : le budget",
  intro: "<p>Cours d'exemple <strong>inventé</strong>, pour essayer le skill. Léa lance une petite boutique en ligne et apprend à piloter ses chiffres.</p>",
  lessons: [{
    title: "Qu'est-ce qu'un budget ?",
    story: "Léa vient d'ouvrir sa boutique. Avant de commander son premier stock, elle se demande combien elle peut dépenser.",
    html: `<h3>Le budget</h3>
<p>Un <strong>budget</strong> est un plan chiffré des recettes et des dépenses prévues sur une période. <em>Exemple : Léa prévoit 2 000 € de ventes et 1 500 € de charges pour le mois de mars.</em></p>
<div class="callout"><span class="lbl">À retenir</span><p>Budget = <strong>prévision</strong> chiffrée, sur une <strong>période</strong> donnée.</p></div>
<div class="callout attention"><span class="lbl">Attention</span><p>Un budget n'est pas un bilan : il parle de l'<strong>avenir</strong>, le bilan parle du passé.</p></div>
<div class="schema"><div class="box">Prévoir</div><div class="arrow">→</div><div class="box cle">Budget</div><div class="arrow">→</div><div class="box">Comparer au réel</div></div>
<h3>L'écart</h3>
<p>L'<strong>écart</strong> mesure la différence entre le réel et le prévu : <strong>écart = réel − prévu</strong>. <em>Exemple : Léa avait prévu 100 € de transport et en a dépensé 120 € : l'écart est de +20 €.</em></p>
<div class="callout exemple"><span class="lbl">Exemple</span><p><em>Un écart de +20 € sur une dépense veut dire : Léa a dépensé 20 € de plus que prévu.</em></p></div>
<div class="recap"><table><tr><th>Notion</th><th>En une phrase</th></tr><tr><td>Budget</td><td>Plan chiffré des recettes et dépenses à venir</td></tr><tr><td>Écart</td><td>Réel moins prévu</td></tr></table></div>`,
    notions: [
      {name: "Budget", questions: [
        {type: "cours", q: "Un budget est…", good: "une prévision chiffrée sur une période", bad: ["un bilan chiffré de la période passée", "une liste de souhaits sans montants"], why: "Il porte sur l'avenir et il est chiffré."},
        {type: "cas", q: "Léa estime ses ventes et ses charges de mars. Elle établit…", good: "un budget pour le mois de mars", bad: ["un bilan de la boutique en mars", "un inventaire du stock de mars"], why: "Estimer des montants à venir, c'est budgéter."},
        {type: "cours", q: "Quelle phrase décrit un budget ?", good: "Il compare des prévisions au réel ensuite", bad: ["Il résume uniquement ce qui s'est passé", "Il est valable sans aucune période"], why: "Le budget sert de repère pour comparer plus tard avec le réel."}
      ]},
      {name: "Écart", questions: [
        {type: "cours", q: "L'écart se calcule…", good: "réel moins prévu", bad: ["prévu plus réel", "réel multiplié par prévu"], why: "C'est la différence entre le réel et le prévu."},
        {type: "cas", q: "Prévu : 100 €. Réel : 120 €. L'écart vaut…", good: "+20 €", bad: ["−20 €", "220 €"], why: "120 − 100 = +20."},
        {type: "cas", q: "Un écart de +20 € sur une dépense signifie…", good: "Léa a dépensé plus que prévu", bad: ["Léa a dépensé moins que prévu", "Léa n'a rien dépensé"], why: "Réel supérieur au prévu."}
      ]}
    ]
  }],
  exam: {
    format: "Rédaction courte, 20 minutes, papier",
    minutes: 20,
    statement: "<p>Léa prévoyait 2 000 € de ventes en mars et en a réalisé 1 800 €.</p>",
    questions: [
      {q: "Définir un budget.", points: 8, answer: "<p>Plan chiffré des recettes et dépenses prévues sur une période.</p>", grid: ["prévision", "chiffré", "période"]},
      {q: "Calculer l'écart sur les ventes et l'interpréter.", points: 12, answer: "<p>Écart = 1 800 − 2 000 = −200 €. Léa a vendu 200 € de moins que prévu.</p>", grid: ["formule réel − prévu", "résultat −200 €", "interprétation correcte"]}
    ]
  }
};
