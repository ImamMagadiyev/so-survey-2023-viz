// le top 5 des outils de communication

// =======================================================
// Graphique 6:  le top 5 des outils de communication utilisés par les professionnels dans le cadre de leur travail en
//fonction de leur métier (DevType) et de leur continent. L’utilisateur pourra choisir
//d’etendre les données au top 6, 7, 8.
// =======================================================
// rose, bleu marine, jaune, vert clair, marron, cyan, lavande, anthracite (aucune n'est dans COULEURS_OS)
let COULEURS_Office = ["#5f5ff8", "#ee5555", "#5ce759", "#f55394", "#f8ec4a", "#574f4d", "#72c1ef", "#f5972d"];

let top5tools = null;

// On crée le graphique en anneau et on remplit la liste des métiers
// puis on met à jour le graphique quand on change le continent, le métier ou le top
function initialiserTools() {
  top5tools = creerGraphique("chartTop5Tools", "pie", "Nombre de professionnels");

  // Une couleur différente pour chaque part
  top5tools.data.datasets[0].backgroundColor = COULEURS_Office;
  top5tools.data.datasets[0].borderColor = "#ffffff";
  top5tools.update();

  remplirMetiers("continentTools", "metierTools");
  afficherTopTools();

  // Quand on change de continent on recharge la liste des métiers puis le graphique
  $("#continentTools").on("change", function () {
    remplirMetiers("continentTools", "metierTools");
    afficherTopTools();
  });

  // Quand on change de métier on met à jour le graphique
  $("#metierTools").on("change", function () {
    afficherTopTools();
  });

  // Quand on change le top 5, 6, 7 ou 8 on met à jour le graphique
  $("#top5tools").on("change", function () {
    afficherTopTools();
  });
}

// affiche le nombre d' utilisateurs utilisant un outils de communication
function afficherTopTools() {
  let lignes = donnees[$("#continentTools").val()];
  lignes = filtrer(lignes, "DevType", $("#metierTools").val());

  let resultat = compterNbOccurences(lignes,"OfficeStackSyncHaveWorkedWith");
  resultat = trierParValeur(resultat);
  resultat = garderTop(resultat, Number($("#top5tools").val()));

  majGraphique(top5tools, resultat.labels, resultat.valeurs);
}
