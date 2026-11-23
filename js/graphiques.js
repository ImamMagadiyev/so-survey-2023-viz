// Crée un graphique Chart.js vide dans le <canvas> qui a l'id idCanvas
// Renvoie le graphique pour pouvoir le mettre à jour plus tard
function creerGraphique(idCanvas, type, titre) {
  let canvas = document.getElementById(idCanvas);

  let graphique = new Chart(canvas, {
    type: type,
    data: {
      labels: [],
      datasets: [
        {
          label: titre,
          data: [],
          borderColor: "#1f7a5c",
          backgroundColor: "#1f7a5c",
          borderWidth: 3
        }
      ]
    },
    options: {
      maintainAspectRatio: false
    }
  });

  return graphique;
}

// Ajoute un titre sous l'axe horizontal et à côté de l'axe vertical
// À utiliser seulement pour les courbes et les barres
function ajouterTitresAxes(graphique, titreX, titreY) {
  // On affiche le titre de l'axe horizontal avec le texte reçu
  graphique.options.scales.x.title.display = true;
  graphique.options.scales.x.title.text = titreX;

  // On affiche le titre de l'axe vertical avec le texte reçu
  graphique.options.scales.y.title.display = true;
  graphique.options.scales.y.title.text = titreY;

  // On décale les textes de l'axe horizontal de 11 pixels vers la droite
  graphique.options.scales.x.ticks.labelOffset = 11;

  // L'axe vertical commence à 0 pour montrer les proportions
  graphique.options.scales.y.beginAtZero = true;

  // On redessine le graphique avec les nouveaux réglages
  graphique.update();
}

// Remplace les données d'un graphique et le redessine
// labels contient le texte affiché sous chaque point barre ou part
// valeurs contient les nombres à afficher dans le même ordre que labels
function majGraphique(graphique, labels, valeurs) {
  graphique.data.labels = labels;
  graphique.data.datasets[0].data = valeurs;
  graphique.update();
}
