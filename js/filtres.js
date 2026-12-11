/* ----------------------------------------------------------------
 * FILTRES ET LISTES DÉROULANTES
 *
 * Ces fonctions sélectionnent les personnes selon les choix de
 * l'utilisateur et remplissent les listes déroulantes des filtres.
 * La valeur "tous" correspond toujours à l'option Tous des listes.
 * ---------------------------------------------------------------- */

/* ----------------------------------------------------------------
 * Garde seulement les personnes dont le critère vaut la valeur demandée.
 *
 * La valeur "tous" désactive le filtre et renvoie toutes les personnes.
 * La comparaison porte sur la réponse entière, la fonction est donc
 * prévue pour les critères à réponse unique comme Country, DevType
 * ou TrancheExp.
 * ---------------------------------------------------------------- */
function filtrer(lignes, critere, valeur) {
  if (valeur == "tous") {
    return lignes;
  }

  let resultat = [];
  for (let i = 0; i < lignes.length; i++) {
    if (lignes[i][critere] == valeur) {
      resultat.push(lignes[i]);
    }
  }

  return resultat;
}

/* ----------------------------------------------------------------
 * Renvoie les différentes réponses d'un critère, sans doublon et
 * triées par ordre alphabétique.
 *
 * Sert à construire les listes déroulantes à partir des données, ce
 * qui évite d'écrire à la main la liste des pays ou des métiers.
 * Les réponses "NA" sont écartées.
 * ---------------------------------------------------------------- */
function getValeurs(lignes, critere) {
  let valeurs = [];

  for (let i = 0; i < lignes.length; i++) {
    let valeur = lignes[i][critere];

    let trouve = false;
    for (let j = 0; j < valeurs.length; j++) {
      if (valeurs[j] == valeur) {
        trouve = true;
      }
    }

    if (trouve == false && valeur != "NA") {
      valeurs.push(valeur);
    }
  }

  valeurs.sort();
  return valeurs;
}

/* ----------------------------------------------------------------
 * Remplit une liste déroulante avec l'option Tous puis une option par valeur.
 *
 * L'ancien contenu est d'abord vidé, ce qui permet de rappeler la
 * fonction à chaque changement de continent sans créer de doublons.
 * ---------------------------------------------------------------- */
function remplirSelect(idSelect, valeurs) {
  $("#" + idSelect).empty();
  $("#" + idSelect).append('<option value="tous">Tous</option>');

  for (let i = 0; i < valeurs.length; i++) {
    $("#" + idSelect).append('<option value="' + valeurs[i] + '">' + valeurs[i] + '</option>');
  }
}

/* ----------------------------------------------------------------
 * Remplit la liste des pays avec les pays du continent sélectionné.
 *
 * idContinent et idPays sont les id des deux listes déroulantes
 * du graphique concerné.
 * ---------------------------------------------------------------- */
function remplirPaysDuContinent(idContinent, idPays) {
  let continent = $("#" + idContinent).val();
  remplirSelect(idPays, getValeurs(donnees[continent], "Country"));
}

/* ----------------------------------------------------------------
 * Renvoie les personnes du continent et du pays sélectionnés.
 *
 * C'est le point de départ de tous les graphiques qui ont un filtre
 * par pays.
 * ---------------------------------------------------------------- */
function getLignesChoisies(idContinent, idPays) {
  let continent = $("#" + idContinent).val();
  let pays = $("#" + idPays).val();
  return filtrer(donnees[continent], "Country", pays);
}

/* ----------------------------------------------------------------
 * Remplit la liste des métiers avec ceux présents sur le continent
 * sélectionné.
 * ---------------------------------------------------------------- */
function remplirMetiers(idContinent, idMetier) {
  let continent = $("#" + idContinent).val();
  remplirSelect(idMetier, getValeurs(donnees[continent], "DevType"));
}
