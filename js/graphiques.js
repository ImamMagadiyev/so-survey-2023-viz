/* ----------------------------------------------------------------
 * OUTILS COMMUNS AUX GRAPHIQUES
 *
 * Création, mise à jour et réglages partagés par les six graphiques.
 * Chaque fichier du dossier graphiques s'appuie sur ces fonctions
 * pour ne pas répéter la configuration de Chart.js.
 * ---------------------------------------------------------------- */

// Même police et même couleur de texte que le reste de la page pour tous les graphiques
Chart.defaults.font.family = "Public Sans";
Chart.defaults.color = "#5b6878";

/* ----------------------------------------------------------------
 * Crée un graphique Chart.js vide et le renvoie pour le mettre à jour
 * plus tard avec majGraphique.
 *
 * idCanvas est l'id de la balise canvas et type le type Chart.js,
 * c'est à dire "line", "bar", "pie" ou "doughnut". titre est le nom
 * de la série de données.
 * Passer couche à true donne des barres horizontales. Ce réglage doit
 * être fait à la création car Chart.js ne le prend pas en compte après.
 * ---------------------------------------------------------------- */
function creerGraphique(idCanvas, type, titre, couche) {
  let canvas = document.getElementById(idCanvas);

  let axe = "x";
  if (couche == true) {
    axe = "y";
  }

  // Les barres sont pleines, une courbe est remplie en vert très clair en dessous
  let couleurFond = "#1f7a5c";
  if (type == "line") {
    couleurFond = "rgba(31, 122, 92, 0.12)";
  }

  // Réglages d'une courbe ou de barres, avec des axes et sans légende
  // maintainAspectRatio à false laisse le CSS de la zone fixer la hauteur du graphique
  let options = {
    maintainAspectRatio: false,
    indexAxis: axe,
    plugins: {
      // Le titre des axes dit déjà ce qu'on mesure, la légende ferait doublon
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        grid: {
          color: "#eef1f4"
        }
      },
      y: {
        grid: {
          color: "#eef1f4"
        }
      }
    }
  };

  // Un camembert ou un anneau n'a pas d'axes, on les retire
  // La légende devient indispensable pour savoir à quoi correspond chaque couleur
  if (type == "pie" || type == "doughnut") {
    options.scales = {};
    options.plugins.legend.display = true;
    options.plugins.legend.position = "right";
  }

  // Chaque type de graphique ignore les réglages qui ne le concernent pas
  // Les points ne servent qu'à la courbe, borderRadius et maxBarThickness qu'aux barres
  let graphique = new Chart(canvas, {
    type: type,
    data: {
      labels: [],
      datasets: [
        {
          label: titre,
          data: [],
          borderColor: "#1f7a5c",
          backgroundColor: couleurFond,
          borderWidth: 3,
          fill: true,
          pointBackgroundColor: "#ffffff",
          pointBorderWidth: 2,
          pointRadius: 5,
          borderRadius: 6,
          maxBarThickness: 48
        }
      ]
    },
    options: options
  });

  return graphique;
}

/* ----------------------------------------------------------------
 * Ajoute un titre sous l'axe horizontal et le long de l'axe vertical.
 *
 * Fait aussi démarrer l'axe vertical à zéro pour ne pas exagérer
 * visuellement les écarts entre les valeurs.
 * Réservé aux courbes et aux barres, un camembert n'a pas d'axes.
 * ---------------------------------------------------------------- */
function ajouterTitresAxes(graphique, titreX, titreY) {
  graphique.options.scales.x.title.display = true;
  graphique.options.scales.x.title.text = titreX;

  graphique.options.scales.y.title.display = true;
  graphique.options.scales.y.title.text = titreY;

  graphique.options.scales.y.beginAtZero = true;

  // On laisse de l'espace entre chaque titre et les valeurs de son axe pour aérer le graphique
  graphique.options.scales.x.title.padding = { top: 14 };
  graphique.options.scales.y.title.padding = { bottom: 14 };

  // Les options modifiées ne sont prises en compte qu'au prochain dessin
  graphique.update();
}

/* ----------------------------------------------------------------
 * Remplace les données d'un graphique puis le redessine.
 *
 * labels contient le texte de chaque point, barre ou part, et valeurs
 * les nombres correspondants dans le même ordre.
 * ---------------------------------------------------------------- */
function majGraphique(graphique, labels, valeurs) {
  graphique.data.labels = labels;
  graphique.data.datasets[0].data = valeurs;
  graphique.update();
}

/* ----------------------------------------------------------------
 * Ajoute le symbole € après chaque graduation de l'axe vertical.
 *
 * Chart.js appelle cette fonction pour chaque graduation et affiche
 * le texte qu'elle renvoie. Pour des barres couchées, les euros sont
 * sur l'axe horizontal et le réglage se fait sur scales.x.
 * ---------------------------------------------------------------- */
function afficherEurosAxeY(graphique) {
  graphique.options.scales.y.ticks.callback = function (valeur) {
    return valeur + " €";
  };

  graphique.update();
}
