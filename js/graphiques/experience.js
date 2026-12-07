// ===============================================
// Graphique 1, revenu moyen selon l'expérience   
// ===============================================

// Le graphique du revenu selon l'expérience
let chartExperience = null;

// En affichage par année on cache les années qui ont moins de ce nombre de réponses
let MINIMUM_PAR_ANNEE = 10;

// Prépare le graphique 1 en créant le graphique et en remplissant la liste des pays
// et met à jour le graphique quand on change de continent ou de pays
function initialiserExperience() {
  chartExperience = creerGraphique("chartExperience", "line", "Revenu moyen annuel (€)");
  ajouterTitresAxes(chartExperience, "Années d'expérience professionnelle", "Revenu moyen annuel en euros");
  afficherEurosAxeY(chartExperience);

  // On décale les textes de l'axe horizontal de 11 pixels vers la droite
  // et on laisse de la place à droite pour que le dernier texte ne soit pas coupé
  chartExperience.options.scales.x.ticks.labelOffset = 11;

  chartExperience.options.layout.padding = { 
    right: 45 
  };
  chartExperience.update();

  remplirPaysDuContinent("continent", "pays");
  afficherExperience();

  // Quand on change de continent on recharge la liste des pays puis le graphique
  $("#continent").on("change", function () {
    remplirPaysDuContinent("continent", "pays");
    afficherExperience();
  });

  // Quand on change de pays on met juste à jour le graphique
  $("#pays").on("change", function () {
    afficherExperience();
  });

  // Quand on change l'affichage par tranche ou par année on met a jour le graphique
  $("#affichageExperience").on("change", function () {
    afficherExperience();
  });
}

// Calcule le revenu moyen par tranche d'expérience pour le graphique 1
// avec le continent et le pays choisis puis met à jour le graphique
function afficherExperience() {
  let lignes = getLignesChoisies("continent", "pays");
  let resultat = null;

  if ($("#affichageExperience").val() == "tranche") {
    resultat = calculerMoyennes(lignes, "TrancheExp");
    resultat = trierSelonOrdre(resultat, TRANCHES_EXP);
  } else {
    // Année par année certaines années ont très peu de réponses donc on les enlève
    resultat = calculerMoyennes(lignes, "AnneesExp");
    resultat = enleverPetitsGroupes(resultat, MINIMUM_PAR_ANNEE);
    resultat = trierSelonOrdre(resultat, ORDRE_ANNEES);
  }

  majGraphique(chartExperience, resultat.labels, resultat.valeurs);
}