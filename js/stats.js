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

  let effectifs = [];
  for (let i = 0; i < labels.length; i++) {
    effectifs.push(nombres[labels[i]]);
  }

  return  {
    labels: labels,
    valeurs: valeurs,
    effectifs: effectifs
  };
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

// Enleve les groupes qui ont moins de réponses que le minimum
function enleverPetitsGroupes(resultat, minimum) {
  let labels = [];
  let valeurs = [];
  let effectifs = [];

  for (let i = 0; i < resultat.labels.length; i++) {
    if (resultat.effectifs[i] >= minimum) {
      labels.push(resultat.labels[i]);
      valeurs.push(resultat.valeurs[i]);
      effectifs.push(resultat.effectifs[i]);
    }
  }

  return {
    labels: labels,
    valeurs: valeurs,
    effectifs: effectifs
  };
}

// Range les labels et leur valeurs de plus grand au plus petit
// A chaque tour on cherche la plus grande valeur qui reste et on la met a sa place
function trierParValeur(resultat) {
  let labels = [];
  let valeurs = [];

  // on fait une copie pour ne pas modifier les tableaux de depart
  for (let i = 0; i < resultat.labels.length; i++) {
    labels.push(resultat.labels[i]);
    valeurs.push(resultat.valeurs[i]);
  }

  for (let i = 0; i < valeurs.length; i++) {
    let indiceMax = i;

    for (let j = i + 1; j < valeurs.length; j++) {
      if (valeurs[j] > valeurs[indiceMax]) {
        indiceMax = j;
      }
    }

    // on echange la valeur a la place i avec la plus grande trouvee
    let valeurTemp = valeurs[i];
    valeurs[i] = valeurs[indiceMax];
    valeurs[indiceMax] = valeurTemp;

    // Et on echange les labels de la meme facon pour qu'ils restent ensemble
    let labelTemp = labels[i];
    labels[i] = labels[indiceMax];
    labels[indiceMax] = labelTemp;
  }

  return {
    labels: labels,
    valeurs: valeurs
  };
}