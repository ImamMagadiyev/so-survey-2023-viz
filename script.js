let requeteNA = $.ajax({
  type: "GET",
  url: "data/survey_results_NA.json",
  dataType: "json"
});

let requeteWE = $.ajax({
  type: "GET",
  url: "data/survey_results_WE.json",
  dataType: "json"
});

let jsonData = {};

$.when(requeteNA, requeteWE)
  .done(function (resNA, resWE) {
    jsonData = {
      NA: resNA[0],
      WE: resWE[0]
    };

    console.log(jsonData.NA.length, jsonData.WE.length);

    // Exemple avec l'Europe
    let donnees = jsonData.WE;
    console.log(getCountryData(donnees, "France").slice(0, 3));
    let chart = loadChart(donnees);
    createCountriesDropDown(chart, donnees);
  })
  .fail(function (http_error) {
    let server_msg = http_error.responseText;
    let code = http_error.status;
    let code_label = http_error.statusText;
    alert("Erreur " + code + " (" + code_label + ") : " + server_msg);
  });

  
function getCountryData(data, country) {
  return data.filter(function (row) {
    return row.Country === country;
  });
}