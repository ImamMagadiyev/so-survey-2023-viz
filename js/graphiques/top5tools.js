/* ----------------------------------------------------------------
 * GRAPHIQUE 6
 * Top des outils de communication utilisés au travail
 *
 * Camembert filtrable par continent et par métier. L'utilisateur
 * choisit d'afficher le top 5, 6, 7 ou 8.
 * ---------------------------------------------------------------- */

// Une couleur par part, toutes différentes de COULEURS_OS pour bien distinguer les graphiques 5 et 6
let COULEURS_Office = ["#5f5ff8", "#ee5555", "#5ce759", "#f55394", "#f8ec4a", "#574f4d", "#72c1ef", "#f5972d"];

// Le graphique est créé une seule fois puis mis à jour à chaque changement de filtre
let top5tools = null;

/* ----------------------------------------------------------------
 * Crée le camembert du graphique 6, remplit la liste des métiers et
 * branche les filtres.
 *
 * Appelée une seule fois par chargerDonnees quand les données sont prêtes.
 * ---------------------------------------------------------------- */
function initialiserTools() {
  top5tools = creerGraphique("chartTop5Tools", "pie", "Nombre de professionnels");

  // Un tableau de couleurs donne une couleur différente à chaque part
  // La bordure blanche sépare nettement les parts entre elles
  top5tools.data.datasets[0].backgroundColor = COULEURS_Office;
  top5tools.data.datasets[0].borderColor = "#ffffff";
  top5tools.update();

  remplirMetiers("continentTools", "metierTools");
  afficherTopTools();

  // Un nouveau continent change la liste des métiers, on la recharge avant le graphique
  $("#continentTools").on("change", function () {
    remplirMetiers("continentTools", "metierTools");
    afficherTopTools();
  });

  $("#metierTools").on("change", function () {
    afficherTopTools();
  });

  $("#top5tools").on("change", function () {
    afficherTopTools();
  });
}

/* ----------------------------------------------------------------
 * Compte les outils de communication cités par les professionnels du
 * continent et du métier choisis, garde les plus utilisés et met à
 * jour le camembert.
 *
 * Les outils viennent de la colonne OfficeStackSyncHaveWorkedWith,
 * qui regroupe messagerie, visioconférence et outils collaboratifs.
 * ---------------------------------------------------------------- */
function afficherTopTools() {
  let lignes = donnees[$("#continentTools").val()];
  lignes = filtrer(lignes, "DevType", $("#metierTools").val());

  let resultat = compterNbOccurences(lignes,"OfficeStackSyncHaveWorkedWith");
  resultat = trierParValeur(resultat);
  resultat = garderTop(resultat, Number($("#top5tools").val()));

  majGraphique(top5tools, ajouterValeursAuxLabels(resultat), resultat.valeurs);
}
