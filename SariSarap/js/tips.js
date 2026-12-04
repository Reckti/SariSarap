var seasons = {cool: ["Pechay", "Cauliflower", "Strawberries", "Carrots", "Tomatoes", "Potatoes"],
  dry: ["Mangoes", "Watermelon", "Pineapple", "Corn", "Cucumber", "Melon"],
    rainy: ["Bananas", "Coconut", "Sweet potato", "Eggplant", "Kangkong", "Calamansi"]};

function showSeason(){ var s = document.getElementById("season").value;
  var list = seasons[s];  var html = "";
  for (var i = 0; i < list.length; i++){ html += "<li class='list-group-item'>" + list[i] + "</li>"; }
  document.getElementById("produce").innerHTML = html;
}

var month = new Date().getMonth(); var now = "rainy";
if (month == 11 || month < 2) { now = "cool"; }
else if (month < 5) { now = "dry"; }
document.getElementById("season").value = now;
document.getElementById("season").addEventListener("change", showSeason);
showSeason();
