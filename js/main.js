// Les données du sondage avec donnees.NA pour l'Amérique du Nord et donnees.WE pour l'Europe
let donnees = {};

// Le graphique du revenu selon l'expérience
let chartExperience = null;

// Quand la page est prête on lance le chargement des données
$(document).ready(function () {
  chargerDonnees();
});

// Charge les deux fichiers JSON l'un après l'autre (Amérique du Nord puis Europe)
// Quand tout est chargé on prépare les données et on affiche les graphiques
function chargerDonnees() {
  let requeteNA = $.ajax({
    type: "GET",
    url: "data/survey_results_NA.json"
  });

  requeteNA.done(function (outputNA) {
    donnees.NA = outputNA;
    preparerDonnees(donnees.NA);

    let requeteWE = $.ajax({
      type: "GET",
      url: "data/survey_results_WE.json"
    });

    requeteWE.done(function (outputWE) {
      donnees.WE = outputWE;
      preparerDonnees(donnees.WE);

      initialiserExperience();
    });

    requeteWE.fail(function (http_error) {
      afficherErreur(http_error);
    });
  });

  requeteNA.fail(function (http_error) {
    afficherErreur(http_error);
  });
}

// Affiche un message si un fichier JSON n'a pas pu être chargé
function afficherErreur(http_error) {
  let server_msg = http_error.responseText;
  let code = http_error.status;
  let code_label = http_error.statusText;
  alert("Erreur " + code + " (" + code_label + ") : " + server_msg);
}

// Prépare le graphique 1 en créant le graphique et en remplissant la liste des pays
// et met à jour le graphique quand on change de continent ou de pays
function initialiserExperience() {
  chartExperience = creerGraphique("chartExperience", "line", "Revenu moyen annuel (€)");
  ajouterTitresAxes(chartExperience, "Années d'expérience professionnelle", "Revenu moyen annuel en euros");
  remplirSelect("pays", getValeurs(donnees.WE, "Country"));
  afficherExperience();

  // Quand on change de continent on recharge la liste des pays puis le graphique
  $("#continent").on("change", function () {
    let continent = $("#continent").val();
    remplirSelect("pays", getValeurs(donnees[continent], "Country"));
    afficherExperience();
  });

  // Quand on change de pays on met juste à jour le graphique
  $("#pays").on("change", function () {
    afficherExperience();
  });
}

// Calcule le revenu moyen par tranche d'expérience pour le graphique 1
// avec le continent et le pays choisis puis met à jour le graphique
function afficherExperience() {
  let continent = $("#continent").val();
  let pays = $("#pays").val();

  let lignes = filtrer(donnees[continent], "Country", pays);
  let resultat = calculerMoyennes(lignes, "TrancheExp");
  resultat = trierSelonOrdre(resultat, TRANCHES_EXP);

  majGraphique(chartExperience, resultat.labels, resultat.valeurs);
}
