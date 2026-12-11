/* ----------------------------------------------------------------
 * GRAPHIQUE 4
 * Revenu moyen selon les frameworks web
 *
 * Barres horizontales triées du revenu le plus élevé au plus bas,
 * filtrables par nombre d'années d'expérience, continent et pays.
 * Une personne qui a utilisé plusieurs frameworks compte pour chacun.
 * ---------------------------------------------------------------- */

// Le graphique est créé une seule fois puis mis à jour à chaque changement de filtre
let chartFramework = null;

// Un framework cité par moins de personnes que ce minimum n'est pas affiché
// car sa moyenne ne serait pas représentative
let MINIMUM_FRAMEWORK = 10;

/* ----------------------------------------------------------------
 * Crée le graphique 4, remplit les listes d'expérience et de pays
 * et branche les filtres.
 *
 * Appelée une seule fois par chargerDonnees quand les données sont prêtes.
 * ---------------------------------------------------------------- */
function initialiserFramework() {
  chartFramework = creerGraphique("chartFramework", "bar", "Revenu moyen annuel (€)", true);
  ajouterTitresAxes(chartFramework, "Revenu moyen annuel en euros", "Frameworks web");

  // Les barres sont couchées, les euros sont donc sur l'axe horizontal
  chartFramework.options.scales.x.ticks.callback = function (valeur) {
    return valeur + " €";
  };

  remplirSelect("experienceFramework", ORDRE_ANNEES);
  remplirPaysDuContinent("continentFramework", "paysFramework");
  afficherFramework();

  $("#experienceFramework").on("change", function () {
    afficherFramework();
  });

  // Un nouveau continent change la liste des pays, on la recharge avant le graphique
  $("#continentFramework").on("change", function () {
    remplirPaysDuContinent("continentFramework", "paysFramework");
    afficherFramework();
  });

  $("#paysFramework").on("change", function () {
    afficherFramework();
  });
}

/* ----------------------------------------------------------------
 * Recalcule le revenu moyen par framework web selon l'expérience,
 * le continent et le pays choisis, puis met à jour les barres.
 *
 * Les petits groupes sont retirés avant le tri, qui ne conserve pas
 * les effectifs.
 * ---------------------------------------------------------------- */
function afficherFramework() {
  let lignes = getLignesChoisies("continentFramework", "paysFramework");
  lignes = filtrer(lignes, "AnneesExp", $("#experienceFramework").val());

  let resultat = calculerMoyennes(lignes, "WebframeHaveWorkedWith");
  resultat = enleverPetitsGroupes(resultat, MINIMUM_FRAMEWORK);
  resultat = trierParValeur(resultat);

  majGraphique(chartFramework, resultat.labels, resultat.valeurs);
}
