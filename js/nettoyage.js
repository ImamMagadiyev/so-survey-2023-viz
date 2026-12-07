// Taux de conversion pour passer d'une devise en euros (valeurs moyennes 2023)
let TAUX_EUR = {
  EUR: 1,
  USD: 0.92,
  GBP: 1.15,
  CHF: 1.03,
  PLN: 0.22,
  CAD: 0.68
};

// On ignore les salaires en dehors de ces limites (valeurs fausses dans le sondage)
let SALAIRE_MIN = 1000;
let SALAIRE_MAX = 1000000;

// Les tranches d'expérience dans l'ordre où on veut les afficher
let TRANCHES_EXP = ["0-2 ans", "3-5 ans", "6-10 ans", "11-15 ans", "16-20 ans", "21-30 ans", "31 ans et +"];

let ORDRE_ANNEES = [];
for (let i = 0; i <= 50; i++) {
  ORDRE_ANNEES.push("" + i);
}

// Les niveaux d'études du plus bas au plus haut écrits exactement comme les données
let ORDRE_ETUDES = [
  "Primary/elementary school",
  "Secondary school (e.g. American high school, German Realschule or Gymnasium, etc.)",
  "Some college/university study without earning a degree",
  "Associate degree (A.A., A.S., etc.)",
  "Bachelor’s degree (B.A., B.S., B.Eng., etc.)",
  "Master’s degree (M.A., M.S., M.Eng., MBA, etc.)",
  "Professional degree (JD, MD, Ph.D, Ed.D, etc.)",
  "Something else"
];

// Le nom court en francais de chaque niveau d'études pour l'afficher sous les barres
let NOMS_ETUDES = {
  "Primary/elementary school": "École primaire",
  "Secondary school (e.g. American high school, German Realschule or Gymnasium, etc.)": "Lycée",
  "Some college/university study without earning a degree": ["Université", "sans diplôme"],
  "Associate degree (A.A., A.S., etc.)": "Bac+2",
  "Bachelor’s degree (B.A., B.S., B.Eng., etc.)": "Licence",
  "Master’s degree (M.A., M.S., M.Eng., MBA, etc.)": "Master",
  "Professional degree (JD, MD, Ph.D, Ed.D, etc.)": "Doctorat",
  "Something else": "Autre"
};

// Renvoie le salaire annuel d'une personne converti en euros
// Renvoie null si le salaire est absent dans une devise inconnue ou pas réaliste
function getSalaireEuros(ligne) {
  if (ligne.CompTotal == "NA") {
    return null;
  }

  // Les 3 premières lettres de la devise donnent son code
  let devise = ligne.Currency.substring(0, 3);
  let taux = TAUX_EUR[devise];
  if (taux == undefined) {
    return null;
  }

  let salaire = Number(ligne.CompTotal) * taux;
  if (salaire < SALAIRE_MIN || salaire > SALAIRE_MAX) {
    return null;
  }

  return salaire;
}

// Renvoie le nombre d'années d'expérience professionnelle d'une personne
// Renvoie null si la personne n'a pas répondu
function getAnneesExp(ligne) {
  if (ligne.YearsCodePro == "NA") {
    return null;
  } else if (ligne.YearsCodePro == "Less than 1 year") {
    return 0;
  } else if (ligne.YearsCodePro == "More than 50 years") {
    return 50;
  } else {
    return Number(ligne.YearsCodePro);
  }
}

// Renvoie la tranche d'expérience d'un nombre d'années
function getTrancheExp(annees) {
  if (annees <= 2) {
    return "0-2 ans";
  } else if (annees <= 5) {
    return "3-5 ans";
  } else if (annees <= 10) {
    return "6-10 ans";
  } else if (annees <= 15) {
    return "11-15 ans";
  } else if (annees <= 20) {
    return "16-20 ans";
  } else if (annees <= 30) {
    return "21-30 ans";
  } else {
    return "31 ans et +";
  }
}

// À appeler une seule fois après le chargement des données
// Ajoute à chaque personne deux nouveaux champs SalaireEuros et TrancheExp
// Comme ça on ne refait pas ces calculs à chaque fois qu'on change un filtre
function preparerDonnees(lignes) {
  for (let i = 0; i < lignes.length; i++) {
    lignes[i].SalaireEuros = getSalaireEuros(lignes[i]);

    let annees = getAnneesExp(lignes[i]);
    if (annees == null) {
      lignes[i].TrancheExp = null;
      lignes[i].AnneesExp = null;
    } else {
      lignes[i].TrancheExp = getTrancheExp(annees);
      // On écrit le nombre d'années comme un texte car decouper travaille sur des textes
      lignes[i].AnneesExp = "" + annees;
    }
  }
}

// Coupe une chaîne à chaque ";" et renvoie un tableau
// Par exemple "AWS;Azure;Google Cloud" donne le tableau ["AWS", "Azure", "Google Cloud"]
// S'il n'y a pas de ";", on obtient un tableau avec un seul élément
function decouper(chaine) {
  let morceaux = [];
  let debut = 0;

  for (let i = 0; i < chaine.length; i++) {
    if (chaine.charAt(i) == ";") {
      morceaux.push(chaine.substring(debut, i));
      debut = i + 1;
    }
  }

  // On n'oublie pas le dernier morceau après le dernier ";"
  morceaux.push(chaine.substring(debut, chaine.length));
  return morceaux;
}

// Remplace chaque label par son nom court grace au dictionnaire noms 
function traduireLabels(labels, noms) {
  let resultat = [];

  for (let i = 0; i < labels.length; i++) {
    resultat.push(noms[labels[i]]);
  }

  return resultat;
}