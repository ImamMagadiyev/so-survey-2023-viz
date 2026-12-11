/* ----------------------------------------------------------------
 * CHARGEMENT DES DONNÉES ET DÉMARRAGE
 *
 * Charge les deux fichiers du sondage puis lance la création de
 * chacun des six graphiques.
 * ---------------------------------------------------------------- */

// Les réponses du sondage rangées par continent
// donnees.NA contient l'Amérique du Nord et donnees.WE l'Europe de l'Ouest
// NA et WE sont aussi les valeurs des listes déroulantes de continent
let donnees = {};

// On attend que la page soit construite, sinon les canvas et les listes n'existent pas encore
$(document).ready(function () {
  chargerDonnees();
});

/* ----------------------------------------------------------------
 * Charge le fichier de l'Amérique du Nord puis celui de l'Europe.
 *
 * La seconde requête part seulement quand la première a réussi, ce qui
 * garantit que les deux continents sont prêts au moment de créer les
 * graphiques. Chaque fichier est préparé une seule fois, dès son arrivée.
 * ---------------------------------------------------------------- */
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

/* ----------------------------------------------------------------
 * Prévient l'utilisateur quand un fichier de données n'a pas pu être chargé.
 *
 * Affiche le code HTTP et le message du serveur, par exemple une
 * erreur 404 si le dossier data manque sur le serveur.
 * ---------------------------------------------------------------- */
function afficherErreur(http_error) {
  let server_msg = http_error.responseText;
  let code = http_error.status;
  let code_label = http_error.statusText;
  alert("Erreur " + code + " (" + code_label + ") : " + server_msg);
}
