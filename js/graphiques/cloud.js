/* ----------------------------------------------------------------
 * GRAPHIQUE 3
 * Revenu moyen selon les plateformes cloud
 *
 * Barres horizontales triées du revenu le plus élevé au plus bas,
 * filtrables par nombre d'années d'expérience, continent et pays.
 * Une personne qui a utilisé plusieurs plateformes compte pour chacune.
 * ---------------------------------------------------------------- */

// Le graphique est créé une seule fois puis mis à jour à chaque changement de filtre
let chartCloud = null;

// Une plateforme citée par moins de personnes que ce minimum n'est pas affichée
// car sa moyenne ne serait pas représentative
let MINIMUM_REPONSES = 10;

/* ----------------------------------------------------------------
 * Crée le graphique 3, remplit les listes d'expérience et de pays
 * et branche les filtres.
 *
 * Appelée une seule fois par chargerDonnees quand les données sont prêtes.
 * ---------------------------------------------------------------- */
function initialiserCloud() {
  chartCloud = creerGraphique("chartCloud", "bar", "Revenu moyen annuel (€)", true);
  ajouterTitresAxes(chartCloud, "Revenu moyen annuel en euros", "Plateforme cloud");

  // Les barres sont couchées, les euros sont donc sur l'axe horizontal
  chartCloud.options.scales.x.ticks.callback = function (valeur) {
    return valeur + " €";
  };

  remplirSelect("experienceCloud", ORDRE_ANNEES);
  remplirPaysDuContinent("continentCloud", "paysCloud");
  afficherCloud();

  $("#experienceCloud").on("change", function () {
    afficherCloud();
  });

  // Un nouveau continent change la liste des pays, on la recharge avant le graphique
  $("#continentCloud").on("change", function () {
    remplirPaysDuContinent("continentCloud", "paysCloud");
    afficherCloud();
  });

  $("#paysCloud").on("change", function () {
    afficherCloud();
  });
}

/* ----------------------------------------------------------------
 * Recalcule le revenu moyen par plateforme cloud selon l'expérience,
 * le continent et le pays choisis, puis met à jour les barres.
 *
 * Les petits groupes sont retirés avant le tri, qui ne conserve pas
 * les effectifs.
 * ---------------------------------------------------------------- */
function afficherCloud() {
  let lignes = getLignesChoisies("continentCloud", "paysCloud");
  lignes = filtrer(lignes, "AnneesExp", $("#experienceCloud").val());

  let resultat = calculerMoyennes(lignes, "PlatformHaveWorkedWith");
  resultat = enleverPetitsGroupes(resultat, MINIMUM_REPONSES);
  resultat = trierParValeur(resultat);

  majGraphique(chartCloud, resultat.labels, resultat.valeurs);
}
