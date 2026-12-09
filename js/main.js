// ============================
// Chargement des données     
// ============================

// Les données du sondage avec donnees.NA pour l'Amérique du Nord et donnees.WE pour l'Europe
let donnees = {};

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
      initialiserEtudes();
      initialiserCloud();
      initialiserFramework();
      initialiserOS();
      initialiserTools();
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

