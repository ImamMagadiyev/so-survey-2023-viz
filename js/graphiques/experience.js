/* ----------------------------------------------------------------
 * GRAPHIQUE 1
 * Revenu moyen selon l'expérience professionnelle
 *
 * Courbe filtrable par continent et par pays. L'expérience peut être
 * regroupée par tranches ou affichée année par année.
 * ---------------------------------------------------------------- */

// Le graphique est créé une seule fois puis mis à jour à chaque changement de filtre
let chartExperience = null;

// En affichage par année, une année qui a moins de réponses que ce minimum est masquée
// car sa moyenne ne serait pas représentative
let MINIMUM_PAR_ANNEE = 10;

/* ----------------------------------------------------------------
 * Crée le graphique 1, remplit la liste des pays et branche les filtres.
 *
 * Appelée une seule fois par chargerDonnees quand les données sont prêtes.
 * ---------------------------------------------------------------- */
function initialiserExperience() {
  chartExperience = creerGraphique("chartExperience", "line", "Revenu moyen annuel (€)");
  ajouterTitresAxes(chartExperience, "Années d'expérience professionnelle", "Revenu moyen annuel en euros");
  afficherEurosAxeY(chartExperience);

  // On décale les textes de l'axe horizontal de 11 pixels vers la droite pour les centrer
  // et on laisse de la place à droite pour que le dernier texte ne soit pas coupé
  chartExperience.options.scales.x.ticks.labelOffset = 11;

  chartExperience.options.layout.padding = { 
    right: 45 
  };
  chartExperience.update();

  remplirPaysDuContinent("continent", "pays");
  afficherExperience();

  // Un nouveau continent change la liste des pays, on la recharge avant le graphique
  $("#continent").on("change", function () {
    remplirPaysDuContinent("continent", "pays");
    afficherExperience();
  });

  $("#pays").on("change", function () {
    afficherExperience();
  });

  $("#affichageExperience").on("change", function () {
    afficherExperience();
  });
}

/* ----------------------------------------------------------------
 * Recalcule le revenu moyen selon les filtres choisis et met à jour
 * la courbe.
 *
 * Par tranche, les points suivent l'ordre de TRANCHES_EXP. Par année,
 * les années trop peu représentées sont d'abord retirées, puis les
 * autres sont rangées de 0 à 50.
 * ---------------------------------------------------------------- */
function afficherExperience() {
  let lignes = getLignesChoisies("continent", "pays");
  let resultat = null;

  if ($("#affichageExperience").val() == "tranche") {
    resultat = calculerMoyennes(lignes, "TrancheExp");
    resultat = trierSelonOrdre(resultat, TRANCHES_EXP);
  } else {
    resultat = calculerMoyennes(lignes, "AnneesExp");
    resultat = enleverPetitsGroupes(resultat, MINIMUM_PAR_ANNEE);
    resultat = trierSelonOrdre(resultat, ORDRE_ANNEES);
  }

  majGraphique(chartExperience, resultat.labels, resultat.valeurs);
}
