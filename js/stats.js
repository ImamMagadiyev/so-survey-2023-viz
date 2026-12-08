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

//On va compter combien de personnes ont donné chaque réponse por 1 critère
//Une personne peut avoir plusieurs réponses séparées par";"
// Renvoie deux tableaux : labels (les réponses) et valeurs (le nombre de personnes)

function compterNbOccurences(lignes,critere){
  //lignes continient les reponses d'une personne
  //critere content la colonne quon vise par ex OpSysProfessionaluse
let labels = [];// contiendra les differentes valeurs que peuvent prd le critere
let nombres = {};

for (let i = 0; i<lignes.length; i++){
  let valeur = lignes[i][critere]; // pour chaque personne ont recup sa valeur par ex pour les OS:Personne1=["Windows", "Ubuntu"]

  //On ne considère pas les personnes qui n'ont pas répondu
  if (valeur != null && valeur != "NA" && valeur !=""){
    let cles = decouper(valeur)//decouper "Windows;Ubuntu" en ["Windows", "Ubuntu"].
    for (let j =0;j< cles.length; j++){
      let cle = cles[j];
      //1er fois qu'on voit cette réponse: on la crée à 0
      if (nombres[cle] == undefined) {
        labels.push(cle);
        nombres[cle] = 0;
      }
      nombres[cle] = nombres[cle] + 1;
    }
  }
}

//On met les nombres dans un tableau ds le même ordre que labels
let valeurs = [];
for (let i = 0;i < labels.length; i++){
  valeurs.push(nombres[labels[i]]);
}

return {labels: labels
  ,valeurs: valeurs
};
}

// Garde seulement les n premiers labels et valeurs
// À appeler après trierParValeur pour garder les n plus grands
function garderTop(resultat, n) {
  let labels = [];
  let valeurs = [];

  // On s'arrête à n, ou avant s'il y a moins de n éléments
  let fin = Math.min(n, resultat.labels.length);

  for (let i = 0; i < fin; i++) {
    labels.push(resultat.labels[i]);
    valeurs.push(resultat.valeurs[i]);
  }

  return {
    labels: labels,
    valeurs: valeurs
  };
}