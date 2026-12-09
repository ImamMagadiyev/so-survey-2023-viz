// Garde seulement les personnes dont le critère a la bonne valeur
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

// Renvoie la liste des valeurs différentes d'un critère triée par ordre alphabétique
function getValeurs(lignes, critere) {
  let valeurs = [];

  for (let i = 0; i < lignes.length; i++) {
    let valeur = lignes[i][critere];

    // On regarde si cette valeur est déjà dans la liste
    let trouve = false;
    for (let j = 0; j < valeurs.length; j++) {
      if (valeurs[j] == valeur) {
        trouve = true;
      }
    }

    // On l'ajoute seulement si elle n'y est pas encore (et si ce n'est pas "NA")
    if (trouve == false && valeur != "NA") {
      valeurs.push(valeur);
    }
  }

  valeurs.sort();
  return valeurs;
}

// Remplit une liste déroulante <select> avec une option "Tous" puis une option par valeur
function remplirSelect(idSelect, valeurs) {
  $("#" + idSelect).empty();
  $("#" + idSelect).append('<option value="tous">Tous</option>');

  for (let i = 0; i < valeurs.length; i++) {
    $("#" + idSelect).append('<option value="' + valeurs[i] + '">' + valeurs[i] + '</option>');
  }
}

// Remplit la liste des pays avec les pays du continent choisi
// idContinent et idPays sont les id des deux listes déroulantes du graphique
function remplirPaysDuContinent(idContinent, idPays) {
  let continent = $("#" + idContinent).val();
  remplirSelect(idPays, getValeurs(donnees[continent], "Country"));
}

// Renvoie les personnes du continent et du pays choisis dans les deux listes déroulantes
function getLignesChoisies(idContinent, idPays) {
  let continent = $("#" + idContinent).val();
  let pays = $("#" + idPays).val();
  return filtrer(donnees[continent], "Country", pays);
}

// Remplit la liste des métiers avec les métiers du continent choisi
function remplirMetiers(idContinent, idMetier) {
  let continent = $("#" + idContinent).val();
  remplirSelect(idMetier, getValeurs(donnees[continent], "DevType"));
}