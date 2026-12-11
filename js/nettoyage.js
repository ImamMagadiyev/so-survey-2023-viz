/* ----------------------------------------------------------------
 * NETTOYAGE DES DONNÉES
 *
 * Ce fichier transforme les réponses brutes du sondage en valeurs
 * exploitables. Il convertit les salaires en euros, écarte les
 * salaires aberrants et range chaque personne dans une tranche
 * d'expérience. Il contient aussi les listes qui fixent l'ordre
 * d'affichage des graphiques.
 * ---------------------------------------------------------------- */

// Taux de conversion vers l'euro, en moyenne sur l'année 2023
// Une devise absente de cette liste n'est pas convertie et le salaire est ignoré
let TAUX_EUR = {
  EUR: 1,
  USD: 0.92,
  GBP: 1.15,
  CHF: 1.03,
  PLN: 0.22,
  CAD: 0.68
};

// Un salaire annuel en dehors de ces bornes est considéré comme une erreur de saisie
// (montant mensuel, zéros en trop) et n'est pas pris en compte dans les moyennes
let SALAIRE_MIN = 1000;
let SALAIRE_MAX = 1000000;

// Les tranches d'expérience dans l'ordre de l'axe horizontal
// Les textes doivent être identiques à ceux renvoyés par getTrancheExp
let TRANCHES_EXP = ["0-2 ans", "3-5 ans", "6-10 ans", "11-15 ans", "16-20 ans", "21-30 ans", "31 ans et +"];

// Les années d'expérience de 0 à 50 écrites en texte et dans l'ordre croissant
// Elles servent à ranger l'affichage année par année du graphique 1
let ORDRE_ANNEES = [];
for (let i = 0; i <= 50; i++) {
  ORDRE_ANNEES.push("" + i);
}

// Les niveaux d'études du plus bas au plus élevé, recopiés à l'identique depuis les données
// Attention, Bachelor’s et Master’s utilisent une apostrophe typographique et non une apostrophe droite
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

// Le nom court en français affiché sous chaque barre du graphique 2
// Un tableau de deux textes fait afficher le nom sur deux lignes par Chart.js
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

/* ----------------------------------------------------------------
 * Renvoie le salaire annuel d'une personne converti en euros.
 *
 * Le code de la devise correspond aux trois premières lettres du
 * champ Currency, par exemple "EUR European Euro" donne "EUR".
 * Renvoie null quand le salaire est absent, quand la devise n'a pas
 * de taux connu ou quand le montant sort des bornes réalistes.
 * ---------------------------------------------------------------- */
function getSalaireEuros(ligne) {
  if (ligne.CompTotal == "NA") {
    return null;
  }

  let devise = ligne.Currency.substring(0, 3);
  let taux = TAUX_EUR[devise];
  if (taux == undefined) {
    return null;
  }

  // CompTotal est stocké en texte dans le JSON, il faut le convertir en nombre avant le calcul
  let salaire = Number(ligne.CompTotal) * taux;
  if (salaire < SALAIRE_MIN || salaire > SALAIRE_MAX) {
    return null;
  }

  return salaire;
}

/* ----------------------------------------------------------------
 * Renvoie le nombre d'années d'expérience professionnelle d'une personne.
 *
 * Le sondage enregistre cette valeur en texte. Les deux réponses écrites
 * en toutes lettres sont remplacées par 0 et 50 pour pouvoir être
 * comparées aux autres. Renvoie null si la personne n'a pas répondu.
 * ---------------------------------------------------------------- */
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

/* ----------------------------------------------------------------
 * Associe un nombre d'années d'expérience à sa tranche.
 *
 * Les tests vont de la plus petite borne à la plus grande, donc chaque
 * tranche commence juste après la borne de la précédente.
 * Le texte renvoyé doit exister dans TRANCHES_EXP.
 * ---------------------------------------------------------------- */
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

/* ----------------------------------------------------------------
 * Ajoute à chaque personne les champs calculés dont les graphiques ont besoin.
 *
 * SalaireEuros contient le salaire converti, TrancheExp la tranche
 * d'expérience et AnneesExp le nombre d'années écrit en texte.
 * Ces calculs sont faits une seule fois au chargement, ce qui évite
 * de les refaire à chaque changement de filtre.
 * La fonction modifie directement le tableau reçu et ne renvoie rien.
 * ---------------------------------------------------------------- */
function preparerDonnees(lignes) {
  for (let i = 0; i < lignes.length; i++) {
    lignes[i].SalaireEuros = getSalaireEuros(lignes[i]);

    let annees = getAnneesExp(lignes[i]);
    if (annees == null) {
      lignes[i].TrancheExp = null;
      lignes[i].AnneesExp = null;
    } else {
      lignes[i].TrancheExp = getTrancheExp(annees);
      // AnneesExp est gardé en texte car calculerMoyennes passe chaque valeur à decouper
      lignes[i].AnneesExp = "" + annees;
    }
  }
}

/* ----------------------------------------------------------------
 * Découpe une réponse à choix multiples en tableau de réponses.
 *
 * Dans le sondage, plusieurs réponses sont séparées par le caractère ;
 * Par exemple "AWS;Azure;Google Cloud" donne ["AWS", "Azure", "Google Cloud"].
 * Une réponse unique donne un tableau d'un seul élément, ce qui permet
 * de traiter tous les critères avec le même code.
 * ---------------------------------------------------------------- */
function decouper(chaine) {
  let morceaux = [];
  let debut = 0;

  for (let i = 0; i < chaine.length; i++) {
    if (chaine.charAt(i) == ";") {
      morceaux.push(chaine.substring(debut, i));
      debut = i + 1;
    }
  }

  // Le dernier morceau n'est suivi d'aucun ; donc on l'ajoute après la boucle
  morceaux.push(chaine.substring(debut, chaine.length));
  return morceaux;
}

/* ----------------------------------------------------------------
 * Remplace chaque label par son équivalent dans le dictionnaire noms.
 *
 * Sert à afficher des noms courts en français à la place des longs
 * intitulés anglais du sondage. L'ordre des labels est conservé.
 * ---------------------------------------------------------------- */
function traduireLabels(labels, noms) {
  let resultat = [];

  for (let i = 0; i < labels.length; i++) {
    resultat.push(noms[labels[i]]);
  }

  return resultat;
}
