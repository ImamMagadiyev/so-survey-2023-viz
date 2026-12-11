/* ----------------------------------------------------------------
 * CALCULS STATISTIQUES
 *
 * Ces fonctions produisent et transforment des résultats de la forme
 * { labels, valeurs } où valeurs[i] correspond toujours à labels[i].
 * Aucune ne modifie l'objet reçu, chacune renvoie un nouvel objet,
 * ce qui permet de les enchaîner sans risque.
 * ---------------------------------------------------------------- */

/* ----------------------------------------------------------------
 * Calcule le salaire moyen en euros pour chaque réponse d'un critère.
 *
 * Seules les personnes qui ont à la fois un salaire valide et une
 * réponse au critère sont comptées. Une personne qui a donné plusieurs
 * réponses compte dans chacune d'elles.
 * Renvoie labels, valeurs qui contient les moyennes arrondies à l'euro
 * et effectifs qui contient le nombre de personnes derrière chaque
 * moyenne. Les réponses sont dans l'ordre où elles ont été rencontrées.
 * ---------------------------------------------------------------- */
function calculerMoyennes(lignes, critere) {
  let labels = [];
  let sommes = {};
  let nombres = {};

  for (let i = 0; i < lignes.length; i++) {
    let salaire = lignes[i].SalaireEuros;
    let valeur = lignes[i][critere];

    // null vient de preparerDonnees, "NA" et "" sont les absences de réponse du sondage
    if (salaire != null && valeur != null && valeur != "NA" && valeur != "") {
      let cles = decouper(valeur);

      for (let j = 0; j < cles.length; j++) {
        let cle = cles[j];

        // Première rencontre de cette réponse, on lui crée un compteur à zéro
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

  let valeurs = [];
  for (let i = 0; i < labels.length; i++) {
    valeurs.push(Math.round(sommes[labels[i]] / nombres[labels[i]]));
  }

  // Les effectifs permettent ensuite d'écarter les moyennes calculées sur trop peu de personnes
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

/* ----------------------------------------------------------------
 * Range un résultat selon un ordre fixé à l'avance.
 *
 * Utile quand l'ordre a un sens, comme pour les tranches d'expérience
 * ou les niveaux d'études. Un label absent du tableau ordre disparaît
 * du résultat, et une valeur de ordre absente des données est ignorée.
 * Les effectifs ne sont pas conservés.
 * ---------------------------------------------------------------- */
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

/* ----------------------------------------------------------------
 * Retire les réponses données par trop peu de personnes.
 *
 * Une moyenne calculée sur deux ou trois salaires n'est pas fiable et
 * fausse la lecture du graphique. On garde seulement les groupes dont
 * l'effectif atteint le minimum.
 * À appeler avant les tris, qui ne conservent pas les effectifs.
 * ---------------------------------------------------------------- */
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

/* ----------------------------------------------------------------
 * Trie un résultat de la plus grande valeur à la plus petite.
 *
 * C'est un tri par sélection. À chaque tour on cherche la plus grande
 * valeur restante et on l'échange avec celle de la position courante.
 * Le label est échangé en même temps pour que chaque valeur garde le sien.
 * Le tri se fait sur une copie, le résultat reçu n'est pas modifié.
 * ---------------------------------------------------------------- */
function trierParValeur(resultat) {
  let labels = [];
  let valeurs = [];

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

    let valeurTemp = valeurs[i];
    valeurs[i] = valeurs[indiceMax];
    valeurs[indiceMax] = valeurTemp;

    let labelTemp = labels[i];
    labels[i] = labels[indiceMax];
    labels[indiceMax] = labelTemp;
  }

  return {
    labels: labels,
    valeurs: valeurs
  };
}

/* ----------------------------------------------------------------
 * Compte combien de personnes ont donné chaque réponse d'un critère.
 *
 * Fonctionne comme calculerMoyennes mais compte au lieu de faire une
 * moyenne, et n'a donc pas besoin du salaire. Une personne qui a cité
 * plusieurs réponses est comptée une fois pour chacune.
 * Renvoie labels et valeurs, les valeurs étant des nombres de personnes.
 * ---------------------------------------------------------------- */
function compterNbOccurences(lignes,critere){
let labels = [];
let nombres = {};

for (let i = 0; i<lignes.length; i++){
  let valeur = lignes[i][critere];

  // Les personnes qui n'ont pas répondu au critère sont ignorées
  if (valeur != null && valeur != "NA" && valeur !=""){
    let cles = decouper(valeur)
    for (let j =0;j< cles.length; j++){
      let cle = cles[j];

      // Première rencontre de cette réponse, on lui crée un compteur à zéro
      if (nombres[cle] == undefined) {
        labels.push(cle);
        nombres[cle] = 0;
      }
      nombres[cle] = nombres[cle] + 1;
    }
  }
}

let valeurs = [];
for (let i = 0;i < labels.length; i++){
  valeurs.push(nombres[labels[i]]);
}

return {labels: labels
  ,valeurs: valeurs
};
}

/* ----------------------------------------------------------------
 * Garde seulement les n premiers éléments d'un résultat.
 *
 * Appelée après trierParValeur, elle donne le top n. Si le résultat
 * contient moins de n éléments, il est renvoyé en entier.
 * ---------------------------------------------------------------- */
function garderTop(resultat, n) {
  let labels = [];
  let valeurs = [];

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

/* ----------------------------------------------------------------
 * Ajoute à chaque label son nombre de personnes et sa part en pourcentage.
 *
 * Le texte obtenu contient le nom, le nombre puis le pourcentage entre
 * parenthèses. Il s'affiche dans la légende et dans l'infobulle.
 * Le pourcentage est la part dans le total affiché et non dans l'ensemble
 * des répondants, car une personne peut citer plusieurs réponses.
 * Chaque pourcentage étant arrondi, leur somme peut faire 99 ou 101.
 * Renvoie seulement le tableau des nouveaux labels.
 * ---------------------------------------------------------------- */
function ajouterValeursAuxLabels(resultat) {
  let total = 0;
  for (let i = 0; i < resultat.valeurs.length; i++) {
    total = total + resultat.valeurs[i];
  }

  let labels = [];
  for (let i = 0; i < resultat.labels.length; i++) {
    let pourcentage = Math.round(resultat.valeurs[i] * 100 / total);
    labels.push(resultat.labels[i] + " : " + resultat.valeurs[i] + " (" + pourcentage + " %)");
  }

  return labels;
}
