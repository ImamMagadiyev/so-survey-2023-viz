// =======================================================
// Graphique 2, revenu moyen selon le niveau d'études     
// =======================================================

// le graphique du revenu selon le niveau d'études
let chartEtudes = null;

// Prépare le graphique 2 en créant le graphique en barres et en remplissant la liste des pays
// et met à jour le graphique quand on change de continent ou de pays
function initialiserEtudes() {
  chartEtudes = creerGraphique("chartEtudes", "bar", "Revenu moyen annuel (€)");
  ajouterTitresAxes(chartEtudes, "Plus haut diplôme obtenu", "Revenu moyen annuel en euros");
  afficherEurosAxeY(chartEtudes);

  // On écrit les noms des diplômes à plat au lieu de les pencher
  // et on les affiche tous même s'ils sont serrés
  chartEtudes.options.scales.x.ticks.maxRotation = 5;
  chartEtudes.options.scales.x.ticks.autoSkip = false;

  remplirPaysDuContinent("continentEtudes", "paysEtudes");
  afficherEtudes();

  // Quand on change de continent on recharge la liste des pays puis le graphique
  $("#continentEtudes").on("change", function () {
    remplirPaysDuContinent("continentEtudes", "paysEtudes");
    afficherEtudes();
  });

  // Quand on change de pays on met a jour le graphique
  $("#paysEtudes").on("change", function () {
    afficherEtudes();
  });
}

// Calcule le revenu moyen par niveau d'etudes pour le graphique 2
// avec le continent et le pays choisis puis met a jour le graphique
function afficherEtudes() {
  let lignes = getLignesChoisies("continentEtudes", "paysEtudes");
  let resultat = calculerMoyennes(lignes, "EdLevel");
  resultat = trierSelonOrdre(resultat, ORDRE_ETUDES);

  // On remplace les longs noms anglais par les noms courts en francais
  let noms = traduireLabels(resultat.labels, NOMS_ETUDES);

  majGraphique(chartEtudes, noms, resultat.valeurs);
}