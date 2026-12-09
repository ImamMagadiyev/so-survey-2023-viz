// =======================================================
// Graphique 5: le top 5 des systèmes d’exploitation en fonction du métier (DevType)
// =======================================================
let COULEURS_OS = ["#1f7a5c", "#2e86de", "#f39c12", "#e74c3c", "#8e44ad", "#16a085", "#d35400", "#7f8c8d"];

let chartTop5Os = null;

// On crée le graphique en anneau et on remplit la liste des métiers
// puis on met à jour le graphique quand on change le continent, le métier ou le top
function initialiserOS() {
  chartTop5Os = creerGraphique("chartTop5OS", "doughnut", "Nombre de professionnels");

  // Une couleur différente pour chaque part
  chartTop5Os.data.datasets[0].backgroundColor = COULEURS_OS;
  chartTop5Os.data.datasets[0].borderColor = "#ffffff";
  chartTop5Os.update();

  remplirMetiers("continentOS", "metierOS");
  afficherTopOS();

  // Quand on change de continent on recharge la liste des métiers puis le graphique
  $("#continentOS").on("change", function () {
    remplirMetiers("continentOS", "metierOS");
    afficherTopOS();
  });

  // Quand on change de métier on met à jour le graphique
  $("#metierOS").on("change", function () {
    afficherTopOS();
  });

  // Quand on change le top 5, 6, 7 ou 8 on met à jour le graphique
  $("#topOS").on("change", function () {
    afficherTopOS();
  });
}

// calcule le revenu moyen par framework web pour le graphique 4
// avec l'experience le continent et le pays choisis puis met a jour le graphique
function afficherTopOS() {
  let lignes = donnees[$("#continentOS").val()];
  lignes = filtrer(lignes, "DevType", $("#metierOS").val());

  let resultat = compterNbOccurences(lignes, "OpSysProfessionaluse");
  resultat = trierParValeur(resultat);
  resultat = garderTop(resultat, Number($("#topOS").val()));

  majGraphique(chartTop5Os, resultat.labels, resultat.valeurs);
}
