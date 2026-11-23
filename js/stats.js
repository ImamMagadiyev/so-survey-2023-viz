// Calcule le salaire moyen en euros pour chaque valeur d'un critère
// Renvoie deux tableaux labels les valeurs du critère et valeurs les salaires moyens
// valeurs[0] est le salaire moyen pour labels[0]
function calculerMoyennes(lignes, critere) {
  let labels = [];
  let sommes = {};
  let nombres = {};

  for (let i = 0; i < lignes.length; i++) {
    let salaire = lignes[i].SalaireEuros;
    let valeur = lignes[i][critere];

    // On ne garde que les personnes qui ont un salaire et une réponse pour le critère
    if (salaire != null && valeur != null && valeur != "NA" && valeur != "") {
      // Une personne peut avoir plusieurs réponses
      let cles = decouper(valeur);

      for (let j = 0; j < cles.length; j++) {
        let cle = cles[j];

        // Si c'est la première fois qu'on voit cette valeur on l'ajoute aux labels
        if (sommes[cle] == undefined) {
          labels.push(cle);
          sommes[cle] = 0;
          nombres[cle] = 0;
        }

        sommes[cle] = sommes[cle] + salaire;
        nombres[cle] = nombres[cle] + 1;
      }
    }
  }

  // La moyenne c'est la somme des salaires divisée par le nombre de personnes
  let valeurs = [];
  for (let i = 0; i < labels.length; i++) {
    valeurs.push(Math.round(sommes[labels[i]] / nombres[labels[i]]));
  }

  return { labels: labels, valeurs: valeurs };
}

// Remet les labels et leurs valeurs dans l'ordre du tableau "ordre"
function trierSelonOrdre(resultat, ordre) {
  let labels = [];
  let valeurs = [];

  for (let i = 0; i < ordre.length; i++) {
    for (let j = 0; j < resultat.labels.length; j++) {
      if (resultat.labels[j] == ordre[i]) {
        labels.push(resultat.labels[j]);
        valeurs.push(resultat.valeurs[j]);
      }
    }
  }

  return { labels: labels, valeurs: valeurs };
}
