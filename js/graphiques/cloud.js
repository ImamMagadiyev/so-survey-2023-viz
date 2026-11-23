// =======================================================
// Graphique 3, revenu moyen selon les plateformes cloud
// =======================================================

// Le graphique du revenu selon les plateformes cloud
let chartCloud = null;

// on affiche que les plateformes qui ont au moins ce nombre de reponses
let MINIMUM_REPONSES = 10;

// Prepare le graphique 3 en creant le graphique en barres couchees
// et en remplissant les listes d'experience et de pays
// puis met a jour le graphique quand on change un des trois filtres
function initialiserCloud() {
  chartCloud = creerGraphique("chartCloud", "bar", "Revenu moyen annuel (€)", true);
  ajouterTitresAxes(chartCloud, "Revenu moyen annuel en euros", "Plateforme cloud");

  // Les barres sont couchées donc les euros sont sur l'axe horizontal
  chartCloud.options.scales.x.ticks.callback = function (valeur) {
    return valeur + " €";
  };

  remplirSelect("experienceCloud", TRANCHES_EXP);
  remplirPaysDuContinent("continentCloud", "paysCloud");
  afficherCloud();

  // quand on change l'experience on met a jour le graphique
  $("#experienceCloud").on("change", function () {
    afficherCloud();
  });

  // quand on change de continent on recharge la liste des pays puis le graphique
  $("#continentCloud").on("change", function () {
    remplirPaysDuContinent("continentCloud", "paysCloud");
    afficherCloud();
  });

  // quand on change de pays on met a jour le graphique
  $("#paysCloud").on("change", function () {
    afficherCloud();
  });
}

// calcule le revenu moyen par plateforme cloud pour le graphique 3
// avec l'experience le continent et le pays choisis puis met a jour le graphique
function afficherCloud() {
  let lignes = getLignesChoisies("continentCloud", "paysCloud");
  lignes = filtrer(lignes, "TrancheExp", $("#experienceCloud").val());

  let resultat = calculerMoyennes(lignes, "PlatformHaveWorkedWith");
  resultat = enleverPetitsGroupes(resultat, MINIMUM_REPONSES);
  resultat = trierParValeur(resultat);

  majGraphique(chartCloud, resultat.labels, resultat.valeurs);
}
