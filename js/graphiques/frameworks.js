// =======================================================
// Graphique 4, revenu moyen selon les frameworks web 
// =======================================================

// Le graphique du revenu selon les framework
let chartFramework = null;

// on affiche que les framework qui ont au moins ce nombre de reponses
let MINIMUM_FRAMEWORK = 10;

//Calculer et afficher via la visualisation de votre choix le revenu moyen d’un
//professionnel en fonction des frameworks de développement web avec lesquels
//il a travaillé. L’utilisateur pourra filtrer les données en sélectionnant un nombre
//d’années d’expérience particulier, un continent et un pays.

function initialiserFramework() {
  chartFramework = creerGraphique("chartFramework", "bar", "Revenu moyen annuel (€)", true);
  ajouterTitresAxes(chartFramework, "Revenu moyen annuel en euros", "Frameworks web");

  // Les barres sont couchées donc les euros sont sur l'axe horizontal
  chartFramework.options.scales.x.ticks.callback = function (valeur) {
    return valeur + " €";
  };

  remplirSelect("experienceFramework", TRANCHES_EXP);
  remplirPaysDuContinent("continentFramework", "paysFramework");
  afficherFramework();

  // quand on change l'experience on met a jour le graphique
  $("#experienceFramework").on("change", function () {
    afficherFramework();
  });

  // quand on change de continent on recharge la liste des pays puis le graphique
  $("#continentFramework").on("change", function () {
    remplirPaysDuContinent("continentFramework", "paysFramework");
    afficherFramework();
  });

  // quand on change de pays on met a jour le graphique
  $("#paysFramework").on("change", function () {
    afficherFramework();
  });
}

// calcule le revenu moyen par framework web pour le graphique 4
// avec l'experience le continent et le pays choisis puis met a jour le graphique
function afficherFramework() {
  let lignes = getLignesChoisies("continentFramework", "paysFramework");
  lignes = filtrer(lignes, "TrancheExp", $("#experienceFramework").val());

  let resultat = calculerMoyennes(lignes, "WebframeHaveWorkedWith");
  resultat = enleverPetitsGroupes(resultat, MINIMUM_FRAMEWORK);
  resultat = trierParValeur(resultat);

  majGraphique(chartFramework, resultat.labels, resultat.valeurs);
}
