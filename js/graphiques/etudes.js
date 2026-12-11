/* ----------------------------------------------------------------
 * GRAPHIQUE 2
 * Revenu moyen selon le niveau d'études
 *
 * Barres verticales rangées du diplôme le plus bas au plus élevé,
 * filtrables par continent et par pays.
 * ---------------------------------------------------------------- */

// Le graphique est créé une seule fois puis mis à jour à chaque changement de filtre
let chartEtudes = null;

/* ----------------------------------------------------------------
 * Crée le graphique 2, remplit la liste des pays et branche les filtres.
 *
 * Appelée une seule fois par chargerDonnees quand les données sont prêtes.
 * ---------------------------------------------------------------- */
function initialiserEtudes() {
  chartEtudes = creerGraphique("chartEtudes", "bar", "Revenu moyen annuel (€)");
  ajouterTitresAxes(chartEtudes, "Plus haut diplôme obtenu", "Revenu moyen annuel en euros");
  afficherEurosAxeY(chartEtudes);

  // On limite l'inclinaison des noms de diplômes pour qu'ils restent lisibles
  // et on les affiche tous, sinon Chart.js en saute quand la place manque
  chartEtudes.options.scales.x.ticks.maxRotation = 5;
  chartEtudes.options.scales.x.ticks.autoSkip = false;

  remplirPaysDuContinent("continentEtudes", "paysEtudes");
  afficherEtudes();

  // Un nouveau continent change la liste des pays, on la recharge avant le graphique
  $("#continentEtudes").on("change", function () {
    remplirPaysDuContinent("continentEtudes", "paysEtudes");
    afficherEtudes();
  });

  $("#paysEtudes").on("change", function () {
    afficherEtudes();
  });
}

/* ----------------------------------------------------------------
 * Recalcule le revenu moyen par niveau d'études pour le continent et
 * le pays choisis, puis met à jour les barres.
 *
 * Les niveaux sont rangés selon ORDRE_ETUDES avant d'être traduits,
 * car le tri se fait sur les intitulés anglais d'origine.
 * ---------------------------------------------------------------- */
function afficherEtudes() {
  let lignes = getLignesChoisies("continentEtudes", "paysEtudes");
  let resultat = calculerMoyennes(lignes, "EdLevel");
  resultat = trierSelonOrdre(resultat, ORDRE_ETUDES);

  let noms = traduireLabels(resultat.labels, NOMS_ETUDES);

  majGraphique(chartEtudes, noms, resultat.valeurs);
}
