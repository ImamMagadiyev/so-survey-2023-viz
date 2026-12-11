/* ----------------------------------------------------------------
 * GRAPHIQUE 5
 * Top des systèmes d'exploitation utilisés au travail
 *
 * Anneau filtrable par continent et par métier. L'utilisateur choisit
 * d'afficher le top 5, 6, 7 ou 8.
 * ---------------------------------------------------------------- */

// Une couleur par part, huit en tout pour couvrir le top 8
let COULEURS_OS = ["#1f7a5c", "#2e86de", "#f39c12", "#e74c3c", "#8e44ad", "#16a085", "#d35400", "#7f8c8d"];

// Le graphique est créé une seule fois puis mis à jour à chaque changement de filtre
let chartTop5Os = null;

/* ----------------------------------------------------------------
 * Crée l'anneau du graphique 5, remplit la liste des métiers et
 * branche les filtres.
 *
 * Appelée une seule fois par chargerDonnees quand les données sont prêtes.
 * ---------------------------------------------------------------- */
function initialiserOS() {
  chartTop5Os = creerGraphique("chartTop5OS", "doughnut", "Nombre de professionnels");

  // Un tableau de couleurs donne une couleur différente à chaque part
  // La bordure blanche sépare nettement les parts entre elles
  chartTop5Os.data.datasets[0].backgroundColor = COULEURS_OS;
  chartTop5Os.data.datasets[0].borderColor = "#ffffff";
  chartTop5Os.update();

  remplirMetiers("continentOS", "metierOS");
  afficherTopOS();

  // Un nouveau continent change la liste des métiers, on la recharge avant le graphique
  $("#continentOS").on("change", function () {
    remplirMetiers("continentOS", "metierOS");
    afficherTopOS();
  });

  $("#metierOS").on("change", function () {
    afficherTopOS();
  });

  $("#topOS").on("change", function () {
    afficherTopOS();
  });
}

/* ----------------------------------------------------------------
 * Compte les systèmes cités par les professionnels du continent et du
 * métier choisis, garde les plus utilisés et met à jour l'anneau.
 *
 * Ce graphique n'a pas de filtre par pays, on part donc de toutes les
 * personnes du continent. La valeur de la liste du top est un texte,
 * Number la convertit en nombre pour garderTop.
 * ---------------------------------------------------------------- */
function afficherTopOS() {
  let lignes = donnees[$("#continentOS").val()];
  lignes = filtrer(lignes, "DevType", $("#metierOS").val());

  let resultat = compterNbOccurences(lignes, "OpSysProfessionaluse");
  resultat = trierParValeur(resultat);
  resultat = garderTop(resultat, Number($("#topOS").val()));

  majGraphique(chartTop5Os, ajouterValeursAuxLabels(resultat), resultat.valeurs);
}
